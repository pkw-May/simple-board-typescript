import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { PostsContext } from '../ContextAPI/PostsContext';
import useCallHandler from '../hooks/useCallHandler';
import Icon from './Icon';
import AvatarIcon from './AvatarIcon';

export type PostType = 'listItem' | 'viewItem';

export interface PostInfo {
  type: PostType;
  id?: number;
  userId?: number;
  colorCode?: string;
  title: string;
  content: string;
  name?: string | any;
  date?: string;
}

const PostBox: React.FC<PostInfo> = ({
  type,
  id,
  name,
  colorCode,
  title,
  content,
  date,
}) => {
  const { deletePost: deletePostApi } = useContext(PostsContext);
  const { fetchData } = useCallHandler();
  const navigate = useNavigate();
  const clickHandler = () => {
    if (type === 'listItem') {
      navigate(`/post/${id}`);
    }
  };

  const deletePost = async () => {
    if (type === 'viewItem') {
      if (window.confirm('정말 삭제하시겠습니까?')) {
        const response = await fetchData(() => deletePostApi(id));
        const {
          isLoading: deleteIsLoading,
          data: deleteResult,
          error: deleteError,
        } = response;

        if (!deleteIsLoading && deleteResult) {
          window.alert('게시글이 삭제되었습니다.');
          navigate('/main');
        } else if (deleteError) {
          window.alert(deleteError);
        }
      }
    }
  };

  const isListItem = type === 'listItem';
  const wrapperClasses = `w-full flex flex-col justify-between items-left p-4 mb-[3px] bg-bgBlack rounded-basic ${
    isListItem
      ? 'h-32 border-b border-darkGray cursor-pointer hover:border-0 hover:outline hover:outline-2 hover:outline-skyblue'
      : 'h-[300px] cursor-default'
  }`;

  const headerClasses = `text-left text-white font-bold ${
    isListItem
      ? 'text-base whitespace-nowrap text-ellipsis overflow-hidden mb-2.5'
      : 'text-lg mb-5'
  }`;

  const userAreaClasses = `flex items-center justify-center self-start gap-[7px] text-right text-sm text-gray ${
    isListItem ? 'mb-2.5' : 'mb-[25px]'
  }`;

  const contentClasses = `h-full text-left text-base text-lightGray font-light ${
    isListItem ? 'line-clamp-3 p-0 h-auto' : 'pb-5 overflow-scroll'
  }`;

  return (
    <article className={wrapperClasses} onClick={clickHandler}>
      <div className="h-[90%] flex flex-col items-left">
        {name && colorCode && (
          <p className={userAreaClasses}>
            <AvatarIcon name={name} colorCode={colorCode} size="18px" />
            {name}
          </p>
        )}
        <h5 className={headerClasses}>{title}</h5>
        <div className={contentClasses}>{content}</div>
      </div>
      <div className="h-[10%] flex items-center justify-between py-[15px] px-0 pb-2.5">
        {date && <p className="text-left text-[13px] text-gray">{date}</p>}
        {type === 'viewItem' && (
          <Icon
            icon="trash"
            iconStyle={{ color: 'red', size: '16', disable: false }}
            onClickHandler={deletePost}
          />
        )}
      </div>
    </article>
  );
};

export default PostBox;
