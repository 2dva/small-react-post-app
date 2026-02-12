import { observer } from 'mobx-react-lite'
import { PostItem } from '../../components/PostItem'
import { Segment } from '../../components/Segment'
import { postStore } from '../../store/post'
import css from './index.module.scss'

export const AllPostsPage = observer(() => {
  return (
    <Segment title="All posts">
      <div className={css.posts}>
        {postStore.getAllPosts().map((post) => {
          return <PostItem data={post} key={post.nick} />
        })}
      </div>
    </Segment>
  )
})
