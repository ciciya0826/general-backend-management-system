import { Space, Tag } from "antd"
import "./commonTag.css"
import { useAppDispatch, useAppSelector } from "../store/type"
import { delMenuList, setCurrentMenu } from "../store/reducers/tab"
import { useNavigate } from "react-router"

export default function CommonTag() {
    const tabList = useAppSelector(state => state.tab.tabList)
    const currentMenu = useAppSelector(state => state.tab.currentMenu)
    const dispatch = useAppDispatch()
    const navigate = useNavigate()

    const handleClose = (tag: any, index: any) => {
        const length = tabList.length
        dispatch(delMenuList(tag))
        let newIndex
        if (index === length - 1) {
            newIndex = index - 1
        } else {
            newIndex = index + 1
        }
        const nextTag = tabList[newIndex]
        dispatch(setCurrentMenu(nextTag))
        navigate(nextTag.path)
    }
    //点击tag
    const handleChange = (tag: { path?: string; name: any; label: any }) => {
        dispatch(setCurrentMenu(tag))
        if (tag.path) {
            navigate(tag.path)
        }
    }
    //tag的显示
    const setTag = (flag: boolean, item: { path?: string; name: any; label: any }, index: number) => {
        return (
            flag ?
                <Tag className="tags" color="#55acee" closeIcon key={item.name} onClose={() => handleClose(item, index)}>
                    {item.label}
                </Tag>
                :
                <Tag className="tags" onClick={() => handleChange(item)} key={item.name}>
                    {item.label}
                </Tag>
        )
    }

    return (
        <Space className="common-tag" size={[0, 8]} wrap>
            {tabList.map((item, index) => setTag((item.path === currentMenu.path)&&currentMenu.name!=='', item, index))}
        </Space>
    )
}