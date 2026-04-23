# Viva & Interview Questions

### 1. What is the architecture of your Deepfake Detection model?
**Answer:** Our model uses a hybrid architecture consisting of a Convolutional Neural Network (CNN), specifically ResNet18, combined with a Vision Transformer (ViT). The CNN acts as a spatial feature extractor for individual video frames, capturing artifacts like blurring or odd lighting. The ViT acts as a temporal sequence model, analyzing the relationship between consecutive frames to find inconsistencies over time, such as unnatural blinking or jerky head movements.

### 2. Why did you choose FastAPI for the backend instead of Flask or Django?
**Answer:** FastAPI was chosen because of its high performance and asynchronous capabilities out-of-the-box. Since video processing and AI inference can be computationally heavy and I/O bound, FastAPI's async features prevent the server from blocking while analyzing media, leading to better scalability. Furthermore, its automatic Swagger UI documentation is excellent for enterprise APIs.

### 3. What is the difference between your model and a standard CNN approach?
**Answer:** A standard CNN looks at a video frame-by-frame independently. It can detect if a single image looks tampered with. However, deepfakes are becoming so advanced that individual frames look perfect. Our hybrid model with the Vision Transformer looks at the *sequence* of frames. It understands context over time, so if a face is generated perfectly but the movement doesn't obey the laws of physics or biological constraints, our model detects it.

### 4. How did you handle the frontend performance with large files?
**Answer:** The frontend is built using React with Vite. We implemented file size constraints before uploading to save bandwidth. During the upload and inference process, we manage state efficiently to provide real-time UI feedback (like loading spinners) so the user isn't left hanging. We also use Framer Motion for smooth animations.

### 5. What metrics did you use to evaluate your model?
**Answer:** Accuracy is not enough because datasets can be imbalanced. We primarily looked at the F1-Score, which balances Precision (minimizing false positives, i.e., calling a real video fake) and Recall (minimizing false negatives, i.e., missing an actual deepfake). We also analyzed the Confusion Matrix to understand exactly where the model makes errors.
