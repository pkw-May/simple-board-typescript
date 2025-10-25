import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';

import { AccountContext } from '../../ContextAPI/AccountContext';
import { PostsContext, PostInfo } from '../../ContextAPI/PostsContext';
import useCallHandler from '../../hooks/useCallHandler';

import { Icon, Title, Button, PostBox } from '../../components';
import { PAGE_CONFIGS, BUTTON_CONFIGS } from './DATA';

const Main: React.FC = () => {
  const navigate = useNavigate();
  const { fetchData } = useCallHandler();
  const { userStatus, logout, getSession } = useContext(AccountContext);
  const { getPosts, posts } = useContext(PostsContext);
  const [isLoading, setIsLoading] = useState(true);

  const clickProfile = () => {
    if (userStatus.userSignedIn) {
      if (window.confirm('로그아웃 하시겠습니까?')) {
        logout();
        navigate('/signin');
      }
    } else {
      navigate('/signin');
    }
  };

  const addPost = () => {
    if (userStatus.userTokenCorrect) {
      navigate('/addPost');
    } else {
      window.alert('로그인이 필요한 기능입니다.');
      navigate('/signin');
    }
  };

  const getPostList = async () => {
    try {
      const response = await fetchData(() => getPosts());
      const {
        isLoading: postIsLoading,
        data: postResult,
        error: postError,
      } = response;
      if (!postIsLoading && postResult) {
        setIsLoading(false);
      } else if (postError) {
        alert(postError);
      }
    } catch (e) {
      console.error(e);
      alert(e);
    }
  };

  useEffect(() => {
    getSession();
    getPostList();
  }, []);

  return (
    <div className="w-[95vw] flex items-center justify-center flex-col m-auto pb-[100px] gap-5">
      <div className="w-full flex items-center justify-end mt-5 mb-[-30px]">
        <Icon
          icon={userStatus.userSignedIn ? 'signin' : 'signout'}
          iconStyle={{ size: '20' }}
          onClickHandler={clickProfile}
        />
      </div>
      <Title title={PAGE_CONFIGS.title} />
      <Button
        btnName={BUTTON_CONFIGS.btnName}
        btnStyle={BUTTON_CONFIGS.btnStyle}
        onClickHandler={addPost}
      />
      <div className="w-full flex items-center justify-center flex-col gap-[2px] mt-[30px]">
        {posts.length > 0 &&
          posts.map(({ id, title, content }: PostInfo) => (
            <PostBox
              type="listItem"
              key={id}
              id={id}
              title={title}
              content={content}
            />
          ))}
        <div className="flex items-center justify-center flex-col gap-[5px] font-light text-base text-lightGray">
          {isLoading && (
            <Icon
              icon="loading"
              iconStyle={{ size: '25', color: 'white', disable: true }}
            />
          )}
          {!isLoading && posts.length === 0 && (
            <>
              <Icon
                icon="sadFace"
                iconStyle={{ size: '25', color: 'white', disable: true }}
              />
              게시글이 없습니다...ㅠㅠ
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Main;
