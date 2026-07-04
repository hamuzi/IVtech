const mongoose = require("mongoose");

const voteSchema = new mongoose.Schema(
  {
    targetType: {
      type: String,
      enum: ["question", "answer"],
      required: true,
    },
    targetId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    value: {
      type: Number,
      enum: [-1, 1],
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

voteSchema.index({ targetType: 1, targetId: 1, userId: 1 }, { unique: true });

module.exports = mongoose.model("Vote", voteSchema);
