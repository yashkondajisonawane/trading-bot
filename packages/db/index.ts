
import mongoose, { Schema } from "mongoose";

export const UserSchema=new Schema({
    username:{
        type:String,
        required:true 
    },
    password:{
        type:String,
        required:true
    }
})

const EdgesSchema=new Schema({
    id:{
        type:String,
        required:true
    },
    source:{
        type:String,
        required:true
    },
    target:{
        type:String,
        required:true
    }
},{
    _id:false
})

export const PositionSchema=new Schema({
    x:{
        type:Number,
        required:true
    },
    y:{
        type:Number,
        required:true
    }
},{
    _id:false
})

export const NodeDataSchema=new Schema({
    kind:{
        type:String,
        enum:["ACTION","TRIGGER"],
        metadata:Schema.Types.Mixed
    }
})

export const WorkflowNodesSchema=new Schema({
    id:{
        type:String,
        requied:true
    },
    position:PositionSchema,
    credentials:Schema.Types.Mixed,
    nodeId:{
        type:mongoose.Types.ObjectId,
        ref:'Nodes'
    },
    data:{
       NodeDataSchema
    }
},{
    _id:false
})

export const workflowSchema=new Schema({
    userId:{
        type:mongoose.Types.ObjectId,
        required:true,
        ref:'Users'
    },
    nodes: [WorkflowNodesSchema],
    edges:[EdgesSchema]
})

export const CredentialsTypeSchema=new Schema({
    title:{
        type:String,required:true
    },
    required:{type:Boolean,required:true}
})

export const NodesSchema=new Schema({
  title:{
    type:String,
    required:true
  }  ,
  description:{
    type:String,
    required:true
  },
  type:{
    type:String,
    enum:["ACTION","TRIGGER"],
    required:true
  },
  credentialsType:[CredentialsTypeSchema]
})

const ExecutionSchema=new Schema({
    workflowId:{type:mongoose.Types.ObjectId,required:true,ref:'Workflows'},
    status:{type:String,enum:["PENDING","SUCCESS","FAILURE"]},
    startTime:{type:Date,default:Date.now(),required:true},
    endTime:{type:Date}
})

export const UserModel= mongoose.model("Users",UserSchema);
export const WorkflowModel= mongoose.model("workflows",workflowSchema);
export const NodesModel= mongoose.model("Nodes",NodesSchema);
export const ExecutionModel= mongoose.model("Executions",ExecutionSchema);


// Do not create models on module import to avoid binding them to a different
// mongoose instance (this can cause buffering/timeouts when the app uses a
// separate mongoose connection). Instead export an initializer that accepts
// the mongoose instance from the consumer and returns the bound models.
// export function initModels(mongooseInstance: typeof mongoose) {
//     const UserModel = mongooseInstance.models.Users ?? mongooseInstance.model("Users", UserSchema);
//     const workflowModel = mongooseInstance.models.Workflows ?? mongooseInstance.model("Workflows", workflowSchema);
//     const NodesModel = mongooseInstance.models.Nodes ?? mongooseInstance.model("Nodes", NodesSchema);
//     const ExecutionModel = mongooseInstance.models.Executions ?? mongooseInstance.model("Executions", ExecutionSchema);
//     return { UserModel, workflowModel, NodesModel, ExecutionModel };
// }
  