import type { MenuProps } from 'antd'
import { Layout as AntLayout, Menu as AntMenu, theme } from 'antd'
import { Link, Outlet } from 'react-router-dom'
import { getAllPostsRoute, getNewPostRoute } from '../../lib/routes'
import { postStore } from '../../store/post'
import { Button } from '../Button'
import css from './index.module.scss'

const { Content, Footer, Sider } = AntLayout

type MenuItem = Required<MenuProps>['items'][number]
const items: MenuItem[] = [
  {
    key: 'item1',
    label: <Link to={getAllPostsRoute()}>All posts</Link>,
  },
  {
    key: 'item2',
    label: <Link to={getNewPostRoute()}>Add post</Link>,
  },
]

export const Layout = () => {
  const {
    token: { colorBgContainer },
  } = theme.useToken()

  return (
    <AntLayout style={{ minHeight: '100vh' }}>
      <Sider style={{ background: colorBgContainer }} className={css.sider}>
        <div className={css.logo}>Quick Post</div>
        <AntMenu mode="vertical" items={items} />
        <div className={css.generate}>
          <Button
            onClick={() => {
              postStore.generatePost()
            }}
          >
            Generate post
          </Button>
        </div>
      </Sider>
      <AntLayout>
        <Content style={{ margin: '0 16px' }}>
          <Outlet />
        </Content>
        <Footer style={{ textAlign: 'center' }}></Footer>
      </AntLayout>
    </AntLayout>
  )
}
