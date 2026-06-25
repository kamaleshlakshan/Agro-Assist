# AI Service Documentation

## Plant Disease Detection Service

This is a FastAPI service that uses TensorFlow for plant disease detection.

### Setup Instructions

1. **Install Python Dependencies**
   ```bash
   cd ai
   pip install -r requirements.txt
   ```

2. **Add Pre-trained Model**
   - Place your trained TensorFlow model as `ai/model/plant_model.h5`
   - If no model is provided, the service will use mock predictions

3. **Run the Service**
   ```bash
   uvicorn main:app --reload --host 0.0.0.0 --port 8000
   ```

### API Endpoints

- **GET /health** - Health check
- **POST /predict** - Upload image and get disease prediction
- **GET /diseases** - List all detectable diseases
- **GET /docs** - Interactive Swagger UI

### How It Works

1. User uploads a plant image from the frontend
2. Backend receives the image and sends it to this AI service
3. Image is preprocessed (resized to 224x224, normalized)
4. TensorFlow model predicts the disease class
5. Results are returned with disease name, confidence, and treatment recommendations

### Detectable Diseases

- Healthy Plant
- Early Blight
- Late Blight
- Powdery Mildew
- Leaf Spot

### Model Training Notes

To create a production-ready model:

```python
# Example model architecture
model = tf.keras.Sequential([
    tf.keras.layers.Conv2D(32, (3, 3), activation='relu', input_shape=(224, 224, 3)),
    tf.keras.layers.MaxPooling2D((2, 2)),
    tf.keras.layers.Conv2D(64, (3, 3), activation='relu'),
    tf.keras.layers.MaxPooling2D((2, 2)),
    tf.keras.layers.Flatten(),
    tf.keras.layers.Dense(128, activation='relu'),
    tf.keras.layers.Dropout(0.5),
    tf.keras.layers.Dense(5, activation='softmax')  # 5 disease classes
])

model.compile(optimizer='adam', loss='categorical_crossentropy', metrics=['accuracy'])
# Train with your dataset
model.save('model/plant_model.h5')
```
