
// export type Todo = {
//     id: string;
//     user_id?: number;
//     description: string;
//     task: string;
//     priority: string;
// }
// export type CREATE_TODO_REQUEST = {
// id?: string
//     task: string
//     user_id: number
//     description: string    
//     priority: string
// }
// export type CREATE_TODO_RESPONSE = {
//      task: string;
//     user_id: number;
//     description: string;
//     priority: string;
// }
// export type GET_TODO_REQUEST = void
// export type GET_TODO_RESPONSE = {
//      task: string
//     user_id: number
//     description: string
//     priority: string
// }

// export type UPDATE_TODO_REQUEST = {
//     id: number;
//     user_id?: number;
//     description?: string;
//     priority?: number;
// }
// export type UPDATE_TODO_RESPONSE = {
//     user_id?: number;
//     description: string;
    
//     priority: string;
// }

// export type DELETE_TODO_REQUEST =void
// export type DELETE_TODO_RESPONSE = {
//     message: string;
// }

 

export type Todo = {
  _id?: number
  user_id?: number
  description: string
  task: string
  priority: string,
  complete?: boolean
}
export type CREATE_TODO_REQUEST = {
  massage?: string
  

  task: string
  user_id?: number
  description: string
  priority: string
}

export type CREATE_TODO_RESPONSE = Todo

export type GET_TODO_REQUEST = void
export type GET_TODO_RESPONSE = {
massage:string
   result:{   task: string
    user_id: number
    description: string
    priority: string}
}

export type UPDATE_TODO_REQUEST = {
  id?: number
    user_id?: number
  task?: string
  description?: string
  priority?: string
}

export type UPDATE_TODO_RESPONSE = Todo

export type DELETE_TODO_REQUEST = {
  id?: number
}

export type DELETE_TODO_RESPONSE = {
  message: string
}