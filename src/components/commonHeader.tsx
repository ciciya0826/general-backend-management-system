import { MenuFoldOutlined, MenuUnfoldOutlined } from "@ant-design/icons";
import { Avatar, Button, Dropdown } from "antd";
import { Header } from "antd/es/layout/layout";
import userAvatar from '../assets/images/user.png'
import "./commonHeader.css"
import { useNavigate } from "react-router";

interface iprops {
    isCollapse: boolean,
    onClickHeader: () => void
}

export default function CommonHeader(props: iprops) {
    const { isCollapse, onClickHeader } = props
    const navigate = useNavigate()

    //退出
    const handleLogOut = () => {
        //清除token
        localStorage.removeItem('token')
        navigate('/login')
    }

    const items = [
        {
            key: '1',
            label: (
                <div>
                    个人中心
                </div>
            ),
        },
        {
            key: '2',
            label: (
                <div onClick={handleLogOut} >
                    退出
                </div>
            ),
        }
    ];
    return (
        <Header className="header">
            <Button
                type="text"
                icon={isCollapse ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
                onClick={onClickHeader}
                style={{
                    fontSize: '16px',
                    width: 64,
                    height: 32,
                    background: '#fff'
                }}
            />
            <Dropdown menu={{ items }}>
                <Avatar size={36} src={userAvatar} />
            </Dropdown>
        </Header>
    )
}