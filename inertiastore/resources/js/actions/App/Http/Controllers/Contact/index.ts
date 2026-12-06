import GeneralController from './GeneralController'
import CompanyController from './CompanyController'
import PersonController from './PersonController'
import DetailController from './DetailController'

const Contact = {
    GeneralController: Object.assign(GeneralController, GeneralController),
    CompanyController: Object.assign(CompanyController, CompanyController),
    PersonController: Object.assign(PersonController, PersonController),
    DetailController: Object.assign(DetailController, DetailController),
}

export default Contact