import React from 'react'


const commentsList = [
    {
        name: "Priyanka Vishe",
        text: "Hello",
        replies: [
            {
                name: "Ashwin Vishe",
                text: "Hi",
            },
            {
                name: "Pranjal Patil",
                text: "Hey hi",
            },
        ]
    },
    {
        name: "Anil Vishe",
        text: "Hey",
        replies: [
            {
                name: "Vidya Vishe",
                text: "Hello",
                replies: [
                    {
                        name: "Ashu Vishe",
                        text: "Hi",
                        replies: [
                            {
                                name: "Piyu Patil",
                                text: "Hey hi",
                            },
                        ]
                    },
                ]
            }
        ]
    },

];


const Comment = ({data}) => {
    const {name, text, replies} = data;
    return (
        <div className='flex shadow-sm bg-gray-100 p-2 rounded-lg my-2'>
            <img 
              className='w-12 h-8'
              alt="user" 
              src="https://static.vecteezy.com/system/resources/previews/019/879/186/non_2x/user-icon-on-transparent-background-free-png.png"/>
            <div className='px-3'>
                <p className='font-bold'>{name}</p>
                <p>{text}</p>
            </div> 
        </div>
    )
}

const CommentList = ({comments}) => {
    return comments.map((comment, index) =>(
        <div key={index}>
            <Comment data={comment}/>

            {comment.replies && comment.replies.length > 0 && (
                <div className='pl-6 border-l-2 border-gray-300'>
                    <CommentList comments={comment.replies}/>
                </div>
            )}
        </div>
    ))
}

const CommentsContainer = () => {
  return (
    <div className='max-w-full w-full m-5 p-2 overflow-y-auto'>
        <h1 className='text-2xl font-bold mb-4'>Comments: </h1>
       <CommentList comments={commentsList}/>
    </div>
  )
}

export default CommentsContainer