import { Button, Form, Input, message } from "antd"
import "./login.css"
import { getMenu } from "../../api";
import { Navigate, useNavigate } from "react-router";

export default function Login() {
    const navigate = useNavigate()
    //在登录状态下需要跳转到home
    if (localStorage.getItem('token')) {
        return <Navigate to="/home" replace />
    }
    const handleSubmit = (val: { password: any; username: any }) => {
        if (!val.password || !val.username) {
            return message.open({
                type: 'warning',
                content: '请输入用户名和密码'
            })
        }
        getMenu(val).then(res => {
            console.log(res)
            localStorage.setItem('token', res.data.data.token)
            navigate('/home')
        })
    }
    return (
        <Form className="login-container" onFinish={handleSubmit}>
            <div className="login_title">系统登录</div>
            <Form.Item
                label="账号"
                name="username"
            >
                <Input placeholder="请输入账号" />
            </Form.Item>
            <Form.Item
                label="密码"
                name="password"
            >
                <Input.Password placeholder="请输入密码" />
            </Form.Item>
            <Form.Item className="login-button">
                <Button type="primary" htmlType="submit">登录</Button>
            </Form.Item>
        </Form>
    )
}