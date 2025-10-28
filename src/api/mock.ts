import Mock from "mockjs"
import homeApi from "../assets/mockServeData/home"
import userApi from "../assets/mockServeData/user"
import permissionApi from "../assets/mockServeData/permission"

Mock.mock(/home\/getData/,homeApi.getStatisticalData)
Mock.mock(/user\/getUser/,userApi.getUserList)
Mock.mock(/user\/addUser/,'post',userApi.createUser)
Mock.mock(/user\/editUser/,userApi.updateUser)
Mock.mock(/user\/delUser/,userApi.deleteUser)
Mock.mock(/permission\/getMenu/,'post',permissionApi.getMenu)
