import * as Icon from '@ant-design/icons';
import { Layout, Menu } from 'antd';
import { asideConfig } from '../config/config';
import { useNavigate } from 'react-router';
import { useAppDispatch} from '../store/type';
import { selectMenuList } from '../store/reducers/tab';

const { Sider } = Layout;

interface iprops {
    isCollapse: boolean
}

export const IconToComponent = (name: string) => {
    const AntdIcon = (Icon as any)[name];
    return AntdIcon ? <AntdIcon /> : null
}

export default function CommonAside(props: iprops) {
    const navigate = useNavigate()
    const dispatch = useAppDispatch()
    const { isCollapse } = props
    const items = asideConfig.map(item => {
        const child: any = {
            key: item.path,
            label: item.label,
            icon: IconToComponent(item.icon)
        }
        if (item.children) {
            child.children = item.children.map(subItem => {
                return {
                    key: subItem.path,
                    label: subItem.label,
                    icon: IconToComponent(subItem.icon)
                }
            })
        }
        return child
    })

    //添加数据到store
    const setTabList = (val: any) => {
        console.log(val)
        dispatch(selectMenuList(val))
    }

    const selectMenu = (e: any) => {
        let data:any
        asideConfig.forEach(item => {
            if (item.path === e.keyPath[e.keyPath.length - 1]) {
                data = item
                if (e.keyPath.length > 1 && item.children) {
                    data = item.children.find(child => {
                        return child.path === e.key
                    })
                }
            }
        })
        setTabList({
            path: data.path,
            name: data.name,
            label: data.label
        })
        navigate(e.key)
    }

    return (
        <Sider trigger={null} collapsible collapsed={isCollapse}>
            <div className="demo-logo-vertical" />
            <h3 className='app-name'>{isCollapse ? "后台" : "通用后台管理系统"}</h3>
            <Menu
                theme="dark"
                mode="inline"
                defaultSelectedKeys={['1']}
                items={items}
                style={{ height: '100%' }}
                onClick={selectMenu}
            />
        </Sider>
    )
}