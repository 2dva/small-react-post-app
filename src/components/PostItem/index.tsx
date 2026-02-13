import { DeleteOutlined } from '@ant-design/icons'
import { Button as AntButton, Card as AntCard } from 'antd'
import { Link } from 'react-router'
import { getViewPostRoute } from '../../lib/routes'
import { postStore, type PostLike } from '../../store/post'
import css from './index.module.scss'

export const PostItem = ({ data }: { data: PostLike }) => {
  return (
    <AntCard className={css.post}>
      <h2 className={css.title}>
        <Link className={css.postLink} to={getViewPostRoute({ postNick: data.nick })}>
          {data.name}
        </Link>
      </h2>
      <p className={css.description}>{data.description}</p>
      <AntButton
        type="primary"
        shape="circle"
        className={css.closeButton}
        icon={<DeleteOutlined />}
        onClick={() => postStore.removePost(data.nick)}
      />
    </AntCard>
  )
}
