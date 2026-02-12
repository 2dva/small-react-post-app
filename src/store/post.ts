import { action, makeObservable, observable } from 'mobx'
import _ from 'lodash'

const DEFAULT_POSTS_NUMBER = 3

export type PostValues = {
  nick: string
  name: string
  description: string
  text: string
}

export type PostLike = Omit<PostValues, 'text'>

export type Post = { [k: string]: string }

function generatePosts(n: number): Post[] {
  return _.times(n, (i: number) => {
    i++
    return {
      nick: `cool-post-nick-${i}`,
      name: `Post ${i}`,
      description: `Description of post ${i}`,
      text: _.times(10, (j: number) => `<p>Text Paragraph ${j} of post ${i}...</p>`).join(''),
    } as Post
  })
}

class PostStore {
  allPosts = generatePosts(DEFAULT_POSTS_NUMBER)
  counter = this.allPosts.length

  constructor() {
    makeObservable(this, {
      allPosts: observable,
      addPost: action,
      generatePost: action,
      removePost: action,
    })
  }

  getAllPosts() {
    return [...this.allPosts].reverse().map((post) => _.pick(post, ['nick', 'name', 'description']))
  }

  getPost(id: string) {
    return this.allPosts.find((post) => post.nick === id)
  }

  addPost(values: PostValues) {
    const { nick, name, description, text } = values
    const newPost = {
      nick,
      name,
      description,
      text,
    }
    // throw Error('ALREADY EXIST!')
    this.allPosts.push(newPost)
  }

  generatePost() {
    this.counter++
    const newPost = {
      nick: `cool-post-nick-${this.counter}`,
      name: `Post ${this.counter}`,
      description: `Description of post number ${this.counter}`,
    }
    this.allPosts.push(newPost)
  }

  removePost(nick: string) {
    this.allPosts = this.allPosts.filter((post) => {
      return post.nick != nick
    })
  }
}

export const postStore = new PostStore()
