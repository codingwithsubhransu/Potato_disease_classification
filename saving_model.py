import tensorflow as tf

# 1. Load your .keras file
model = tf.keras.models.load_model('D:\\Projects\\Potato_disease_classification\\saved_models\\1.keras')

# 2. Save it in the SavedModel format inside a versioned folder ('1')
# This creates the structure TF Serving needs
model.export('D:\\Projects\\Potato_disease_classification\\saved_models\\2')
