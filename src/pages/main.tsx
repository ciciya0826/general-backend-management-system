import { Outlet } from "react-router";
import { Layout, theme } from 'antd';
import CommonAside from "../components/commonAside";
import CommonHeader from "../components/commonHeader";
import { useAppDispatch, useAppSelector } from "../store/type";
import { collapseMenu } from "../store/reducers/tab";
import CommonTag from "../components/commonTag";
import RouterAuth from "../routerAuth";

const { Content } = Layout;

export default function Main() {
    const isCollapse = useAppSelector(state => state.tab.isCollapse)
    const dispatch = useAppDispatch()
    const {
        token: { colorBgContainer, borderRadiusLG },
    } = theme.useToken();
    return (
        <RouterAuth>
            <Layout className="main-container">
                <CommonAside isCollapse={isCollapse} />
                <Layout>
                    <CommonHeader isCollapse={isCollapse} onClickHeader={() => dispatch(collapseMenu())} />
                    <CommonTag />
                    <Content
                        style={{
                            margin: '24px 16px',
                            padding: 24,
                            minHeight: 280,
                            background: colorBgContainer,
                            borderRadius: borderRadiusLG,
                        }}
                    >
                        <Outlet />
                    </Content>
                </Layout>
            </Layout>
        </RouterAuth>
    );
}

