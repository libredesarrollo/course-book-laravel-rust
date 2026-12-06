import CategoryController from './CategoryController'
import PostController from './PostController'
import TagController from './TagController'

const Dashboard = {
    CategoryController: Object.assign(CategoryController, CategoryController),
    PostController: Object.assign(PostController, PostController),
    TagController: Object.assign(TagController, TagController),
}

export default Dashboard