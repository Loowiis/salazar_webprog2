import mongoose from 'mongoose';

const articleSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true, trim: true, lowercase: true },
    title: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: ['published', 'draft', 'archived'],
      default: 'draft',
    },
    author: { type: String, required: true, trim: true },
    imageKey: { type: String, default: 'venom1', trim: true },
    content: {
      type: [String],
      default: [],
      validate: {
        validator: (paragraphs) => paragraphs.some((paragraph) => paragraph.trim()),
        message: 'Content is required.',
      },
    },
  },
  { timestamps: true }
);

articleSchema.set('toJSON', {
  transform: (_document, returnedObject) => {
    returnedObject.id = returnedObject._id.toString();
    delete returnedObject._id;
    delete returnedObject.__v;
    return returnedObject;
  },
});

export default mongoose.model('Article', articleSchema);
