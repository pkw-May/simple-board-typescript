import React, { useState, useEffect, useContext } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  AccountContext,
  PostsContext,
  CommentsContext,
} from '../../ContextAPI';
import useCallHandler from '../../hooks/useCallHandler';
import { Icon, Title, PostBox, Button, InputBox } from '../../components';
import CommentBox from './CommentBox';
import { PAGE_CONFIGS, COMMENT_BTN_CONFIG } from './DATA';

const ViewPost: React.FC = () => {
  const navigate = useNavigate();
  const params = useParams();
  const { fetchData } = useCallHandler();
  const { getSession } = useContext(AccountContext);
  const { posts, getPosts } = useContext(PostsContext);
  const { comments, getComments, createComment } = useContext(CommentsContext);
  const postBoxType = 'viewItem';
  const [isPostLoading, setIsPostLoading] = useState(true);
  const [isCommentsLoading, setIsCommentsLoading] = useState(true);

  const [inputData, setInputData] = useState('');

  const updateInput = (e: React.ChangeEvent<HTMLTextAreaElement>): void => {
    const value = e.target.value;
    setInputData(value);
  };

  const goToList = () => {
    navigate('/main');
  };

  const submitComment = async () => {
    const submitData = {
      postId: params.id,
      content: inputData,
    };

    setIsCommentsLoading(true);
    const response = await fetchData(() => createComment(submitData));
    const {
      isLoading: isPostCommentLoading,
      data: postCommentResult,
      error: postCommentError,
    } = response;

    if (!isPostCommentLoading && postCommentResult) {
      window.alert('댓글 등록 성공!');
      setInputData('');
    } else if (postCommentError) {
      window.alert(postCommentError);
      if (postCommentError === '로그인이 필요한 기능입니다.') {
        navigate('/signin');
      }
    }
    await callCommentList(params.id);
  };

  const callPostData = async id => {
    try {
      const response = await fetchData(() => getPosts(id));
      const {
        isLoading: postIsLoading,
        data: postResult,
        error: postError,
      } = response;
      if (!postIsLoading && postResult) {
        setIsPostLoading(false);
      } else if (postError) {
        alert(postError);
      }
    } catch (error) {
      console.error(error);
      alert(error);
    }
  };

  const callCommentList = async postId => {
    try {
      const response = await fetchData(() => getComments(postId));
      const {
        isLoading: commentIsLoading,
        data: commentResult,
        error: commentError,
      } = response;
      if (!commentIsLoading && commentResult) {
        setIsCommentsLoading(false);
      } else if (commentError) {
        alert(commentError);
      }
    } catch (e) {
      console.error(e);
      alert(e);
    }
  };

  useEffect(() => {
    getSession();
    if (!params.id) {
      return;
    }
    callPostData(params.id);
    callCommentList(params.id);
  }, []);

  return (
    <div className="w-[95vw] flex items-center justify-center flex-col m-auto mb-[100px] gap-5">
      <div className="w-full flex items-center justify-start mt-5 mb-[-30px]">
        <Icon
          icon="back"
          iconStyle={{ size: '20' }}
          onClickHandler={goToList}
        />
      </div>

      <Title title={PAGE_CONFIGS.title} />

      <div className="w-full">
        {isPostLoading && (
          <div className="flex items-center justify-center flex-col gap-[5px] font-light text-base text-lightGray">
            <Icon icon="loading" iconStyle={{ size: '25', disable: true }} />
          </div>
        )}
        {!isPostLoading && posts.length > 0 && (
          <PostBox type={postBoxType} {...posts[0]} />
        )}
      </div>

      <div className="w-full grid grid-cols-[2.5fr_1fr] gap-1.5 items-end">
        <InputBox
          onChangeHandler={updateInput}
          value={inputData}
          type="comment"
          name={PAGE_CONFIGS.inputContent.name}
        />
        <Button {...COMMENT_BTN_CONFIG} onClickHandler={submitComment} />
      </div>
      <ul className="w-full flex items-center justify-center flex-col rounded-basic gap-[3px]">
        {isCommentsLoading && (
          <div className="flex items-center justify-center flex-col gap-[5px] font-light text-base text-lightGray">
            <Icon icon="loading" iconStyle={{ size: '25', disable: true }} />
          </div>
        )}
        {!isCommentsLoading &&
          comments.length > 0 &&
          comments.map(({ id, name, colorCode, content }) => (
            <CommentBox
              key={id}
              id={id}
              name={name}
              colorCode={colorCode}
              content={content}
            />
          ))}
        {!isCommentsLoading && comments.length === 0 && (
          <div className="flex items-center justify-center flex-col gap-[5px] font-light text-base text-lightGray">
            <Icon
              icon="sadFace"
              iconStyle={{ size: '25', color: 'white', disable: true }}
            />
            아직 댓글이 없습니다...ㅠㅠ
          </div>
        )}
      </ul>
    </div>
  );
};

export default ViewPost;
