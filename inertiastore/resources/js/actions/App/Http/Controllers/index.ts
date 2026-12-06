import Teams from './Teams'
import Dashboard from './Dashboard'
import Contact from './Contact'
import Blog from './Blog'
import Shop from './Shop'
import TodoController from './TodoController'
import EventDemoController from './EventDemoController'
import LocalizationController from './LocalizationController'
import Settings from './Settings'

const Controllers = {
    Teams: Object.assign(Teams, Teams),
    Dashboard: Object.assign(Dashboard, Dashboard),
    Contact: Object.assign(Contact, Contact),
    Blog: Object.assign(Blog, Blog),
    Shop: Object.assign(Shop, Shop),
    TodoController: Object.assign(TodoController, TodoController),
    EventDemoController: Object.assign(EventDemoController, EventDemoController),
    LocalizationController: Object.assign(LocalizationController, LocalizationController),
    Settings: Object.assign(Settings, Settings),
}

export default Controllers