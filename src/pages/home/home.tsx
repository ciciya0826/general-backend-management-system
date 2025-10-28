import { Card, Col, Row, Table } from "antd";
import "./home.css"
import userAvatar from "../../assets/images/user.png"
import { getData } from "../../api";
import { useEffect, useState } from "react";
import { IconToComponent } from "../../components/commonAside";
import MyEchart from "../../components/Echarts"

interface AxisChartSeries {
  name: string
  type: string
  data: number[]
}

interface OrderChartData {
  xData: string[]
  series: AxisChartSeries[]
}

interface UserChartData {
  xData: string[]
  series: AxisChartSeries[]
}

interface VideoChartData {
  series: {
    type: string
    data: any[]
  }[]
}


export default function Home() {
  const [tableData, setTableData] = useState()
  const [echartData, setEchartData] = useState<{
    order: OrderChartData
    user: UserChartData
    video: VideoChartData
  }>({
    order: { xData: [], series: [] },
    user: { xData: [], series: [] },
    video: { series: [] }
  })


  useEffect(() => {
    getData().then((res) => {
      console.log(res.data)
      const { tableData, orderData, userData, videoData } = res.data.data
      setTableData(tableData)
      const xData = orderData.date;
      const series: { name: string; type: string; data: any; }[] = []
      const keyArray = Object.keys(orderData.data[0])
      keyArray.forEach(key => {
        series.push({
          name: key,
          type: 'line',
          data: orderData.data.map((item: { [x: string]: any; }) => item[key])
        })
      })
      setEchartData({
        order: {
          xData,
          series
        },
        user: {
          xData: userData.map((item: { date: any; }) => item.date),
          series: [
            {
              name: '新增用户',
              data: userData.map((item: { new: any; }) => item.new),
              type: 'bar'
            },
            {
              name: '活跃用户',
              data: userData.map((item: { active: any; }) => item.active),
              type: 'bar'
            }
          ]
        },
        video: {
          series: [
            {
              data: videoData,
              type: 'pie'
            }
          ]
        }
      })
    })
  }, [])

  //table中的数据
  const columns = [
    {
      title: '课程',
      dataIndex: 'name'
    },
    {
      title: '今日购买',
      dataIndex: 'todayBuy'
    },
    {
      title: '本月购买',
      dataIndex: 'monthBuy'
    },
    {
      title: '总购买',
      dataIndex: 'totalBuy'
    }
  ]
  //统计数据
  const countData = [
    {
      "name": "今日支付订单",
      "value": 1234,
      "icon": "CheckCircleOutlined",
      "color": "#2ec7c9"
    },
    {
      "name": "今日收藏订单",
      "value": 3421,
      "icon": "ClockCircleOutlined",
      "color": "#ffb980"
    },
    {
      "name": "今日未支付订单",
      "value": 1234,
      "icon": "CloseCircleOutlined",
      "color": "#5ab1ef"
    },
    {
      "name": "本月支付订单",
      "value": 1234,
      "icon": "CheckCircleOutlined",
      "color": "#2ec7c9"
    },
    {
      "name": "本月收藏订单",
      "value": 3421,
      "icon": "ClockCircleOutlined",
      "color": "#ffb980"
    },
    {
      "name": "本月未支付订单",
      "value": 1234,
      "icon": "CloseCircleOutlined",
      "color": "#5ab1ef"
    }
  ]

  return (
    <div>
      <Row className="home">
        <Col span={8}>
          <Card hoverable>
            <div className="user">
              <img src={userAvatar} alt="" />
              <div className="user-info">
                <p className="name">Admin</p>
                <p className="access">超级管理员</p>
              </div>
            </div>
            <div className="login-info">
              <p>上次登录时间：<span>2021-7-19</span></p>
              <p>上次登录地点：<span>武汉</span></p>
            </div>
          </Card>
          <Card>
            <Table columns={columns} dataSource={tableData} pagination={false} rowKey={"name"} />
          </Card>
        </Col>
        <Col span={16}>
          <div className="num">
            {
              countData.map((item, index) => {
                return (
                  <Card key={index}>
                    <div className="icon-box" style={{ background: item.color }}>
                      {IconToComponent(item.icon)}
                    </div>
                    <div className="detail">
                      <p className="num">¥{item.value}</p>
                      <p className="txt">{item.name}</p>
                    </div>
                  </Card>
                )
              })
            }
          </div>
          {echartData.order && <MyEchart chartData={echartData.order} isAxisChart={true} style={{ height: '280px' }} />}
          <div className="graph">
            {echartData.user && <MyEchart chartData={echartData.user} isAxisChart={true} style={{ height: '240px', width: '50%' }} />}
            {echartData.video && <MyEchart chartData={echartData.video} isAxisChart={false} style={{ height: '260px' ,width:'50%'}} />}
          </div>
        </Col>
      </Row>
    </div>
  );
}

