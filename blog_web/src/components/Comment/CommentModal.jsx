import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { AiOutlineSend } from "react-icons/ai";

const CommentModal = ({ particularBlogId, onCommentAdded }) => {

    const blogID = particularBlogId;
    const { register, handleSubmit, reset } = useForm();
    const [commentLIst, setcommentLIst] = useState([]);
    const userId = JSON.parse(localStorage.getItem("userid"));

    const getcomments = async () => {
        try {
            const res = await axios.get(`http://127.0.0.1:3000/getSingleBlog/${blogID}`);
            setcommentLIst(res.data.blog.comments);
            // console.log (res.data.blog.comments);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        if (blogID) {
            getcomments();
        }
    }, [blogID]);


    useEffect(() => {
        reset({ blogId: blogID, userId: userId });
    }, [blogID, userId, reset]);



    const onSubmit = async (data) => {
        try {
            await axios.post("http://127.0.0.1:3000/commentCreate", data);
            console.log(data);
            getcomments()
            if (typeof onCommentAdded === 'function') {
                onCommentAdded(blogID)
            }
            reset();
            // getcomments();
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <>
            <div
                className="modal fade"
                id="staticBackdrop"
                data-bs-backdrop="static"
                data-bs-keyboard="false"
                tabIndex="-1"
                aria-labelledby="staticBackdropLabel"
                aria-hidden="true"
            >
                <div className="modal-dialog modal-dialog-scrollable">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title" id="staticBackdropLabel">Comments ({commentLIst.length})</h5>
                            <button
                                type="button"
                                className="btn-close"
                                data-bs-dismiss="modal"
                                aria-label="Close"
                            ></button>
                        </div>
                        <div className="modal-body">
                            <div className='row border p-3'>
                                {commentLIst.length === 0 ? (
                                    <p className='text-muted'>Be the first to comment.</p>
                                ) : (
                                    commentLIst.map((comments, index) => (
                                        <div key={index} className="comment border-bottom mt-2 p-2">
                                            <h6 className='text-dark mb-1'>{comments.userId.name}</h6>
                                            <p className='mb-0'>{comments.comment}</p>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                        <div className="modal-footer">
                            <form
                                className="d-flex align-items-center position-relative w-100"
                                onSubmit={handleSubmit(onSubmit)}
                            >
                                <input
                                    type="text"
                                    name="commentInput"
                                    className="form-control pe-5"
                                    placeholder="Write a comment..."
                                    {...register("comment")}
                                />
                                <button
                                    className="btn position-absolute end-0 me-2 p-0 border-0 bg-transparent text-primary"
                                    style={{ top: "5%" }}>
                                    <AiOutlineSend size={20} />
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default CommentModal;
