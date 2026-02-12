import { useParams } from 'react-router'
import { Segment } from '../../components/Segment'
import type { ViewPostRouteParams } from '../../lib/routes'
import { postStore } from '../../store/post'
import css from './index.module.scss'

export const ViewPostPage = () => {
  const { postNick } = useParams() as ViewPostRouteParams
  const post = postStore.getPost(postNick)

  if (typeof post === 'undefined') {
    return (
      <div>
        <h1>Not found</h1>
      </div>
    )
  }
  return (
    <Segment title={post.name} description={post.description}>
      <div className={css.text} dangerouslySetInnerHTML={{ __html: post.text }}></div>
    </Segment>
  )
}
