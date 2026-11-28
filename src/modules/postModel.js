import mongoose from "mongoose";

const postSchema = new mongoose.Schema(
    {
      title: {
        type: String,
        required: true
      },
      content: {
        type: String,
        required: true
      },
        User: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: "User",
        },
      comments:[
        {
          type: mongoose.Schema.Types.ObjectId,
          ref: "comments",
        }
      ]
    },
    {
      timestamps: true,
      toJSON:{virtuals: true},
    }
  );
  
  const post = mongoose.model("post", blogSchema);
  export default post;