import torch
import torch.nn as nn
import torchvision.models as models

class DeepfakeDetector(nn.Module):
    def __init__(self, num_classes=2, sequence_length=10):
        super(DeepfakeDetector, self).__init__()
        self.sequence_length = sequence_length
        
        # CNN for feature extraction (Frame-level)
        resnet = models.resnet18(pretrained=True)
        # Remove the classification head
        self.feature_extractor = nn.Sequential(*list(resnet.children())[:-1])
        
        # Vision Transformer (ViT) for spatial/temporal sequence modeling
        self.embed_dim = 512 # Output of ResNet18
        self.num_heads = 8
        
        encoder_layer = nn.TransformerEncoderLayer(
            d_model=self.embed_dim, 
            nhead=self.num_heads,
            dim_feedforward=1024,
            dropout=0.1,
            batch_first=True
        )
        self.transformer = nn.TransformerEncoder(encoder_layer, num_layers=4)
        
        # Classification Head
        self.fc = nn.Sequential(
            nn.Linear(self.embed_dim, 256),
            nn.ReLU(),
            nn.Dropout(0.3),
            nn.Linear(256, num_classes)
        )
        
    def forward(self, x):
        # x shape: (batch_size, sequence_length, C, H, W)
        batch_size, seq_len, C, H, W = x.size()
        
        # Flatten batch and sequence dimensions for CNN
        x = x.view(batch_size * seq_len, C, H, W)
        
        # Extract features
        features = self.feature_extractor(x) # (batch*seq, 512, 1, 1)
        features = features.view(batch_size, seq_len, self.embed_dim)
        
        # Pass through Transformer
        transformer_out = self.transformer(features) # (batch, seq, 512)
        
        # Global Average Pooling over the sequence dimension
        pooled_out = transformer_out.mean(dim=1) # (batch, 512)
        
        # Classification
        out = self.fc(pooled_out)
        return out
