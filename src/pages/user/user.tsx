import { Button, DatePicker, Form, Input, InputNumber, Modal, Popconfirm, Select, Table } from "antd";
import "./user.css"
import { useEffect, useState } from "react";
import { addUser, delUser, editUser, getUser } from "../../api";
import dayjs from "dayjs";

export default function User() {
  const [listData, setListData] = useState({
    name: ''
  })
  const [tableData, setTableData] = useState([])
  //0新增1编辑
  const [modalType, setModalType] = useState(0)
  const [ismodalOpen, setIsModalOpen] = useState(false)
  const [form] = Form.useForm()

  //点击编辑/新增
  const handleClick = (type: string, rowData?: undefined) => {
    setIsModalOpen(true)
    if (type === 'edit') {
      setModalType(1)
      const cloneData = JSON.parse(JSON.stringify(rowData))
      cloneData.birth = dayjs(cloneData.birth)
      form.setFieldsValue(cloneData)
    } else {
      setModalType(0)
    }
  }
  //表单确认/取消
  const handleOk = () => {
    form.validateFields().then(val => {
      val.birth = dayjs(val.birth).format('YYYY-MM-DD')
      if (modalType) {  //编辑
        editUser(val).then(() => {
          handleCancel()
          getTableData()
        })
      } else {
        addUser(val).then(() => {
          handleCancel()
          getTableData()
        })
      }
    }).catch(err => {
      console.log(err, 'error')
    })
  }
  const handleCancel = () => {
    setIsModalOpen(false)
    form.resetFields()
  }
  //搜索
  const handleFinish = (e: any) => {
    setListData({
      name: e.keyword
    })
  }
  useEffect(() => {
    getTableData()
  }, [listData])
  //删除
  const handleDelete = (rowData: any) => {
    const id = JSON.parse(JSON.stringify(rowData.id))
    delUser({ id }).then(() => {
      getTableData()
    })
  }

  const getTableData = () => {
    getUser(listData).then(res => {
      setTableData(res.data.list)
    })
  }

  const columns = [
    {
      title: '姓名',
      dataIndex: 'name'
    },
    {
      title: '年龄',
      dataIndex: 'age'
    },
    {
      title: '性别',
      dataIndex: 'sex',
      render: (val: any) => {
        return val ? '女' : '男'
      }
    },
    {
      title: '出生日期',
      dataIndex: 'birth'
    },
    {
      title: '地址',
      dataIndex: 'addr'
    },
    {
      title: '操作',
      render: (rowData: undefined) => {
        return (
          <div className="flex-box">
            <Button style={{ marginRight: '5px' }} onClick={() => handleClick('edit', rowData)}>编辑</Button>
            <Popconfirm
              title="提示"
              description="此操作将删除该用户，是否继续？"
              okText="确认"
              cancelText="取消"
              onConfirm={() => handleDelete(rowData)}
            >
              <Button type="primary" danger>删除</Button>
            </Popconfirm>
          </div>
        )
      }
    }
  ]
  useEffect(() => {
    getTableData()
  }, [])

  return (
    <div className="user">
      <div className="flex-box space-between">
        <Button type="primary" onClick={() => handleClick('add')}>+新增</Button>
        <Form
          layout="inline"
          onFinish={handleFinish}>
          <Form.Item name="keyword">
            <Input placeholder="请输入用户名" />
          </Form.Item>
          <Form.Item>
            <Button htmlType="submit" type="primary">搜索</Button>
          </Form.Item>
        </Form>
      </div>
      <Table style={{ marginTop: '10px' }} columns={columns} dataSource={tableData} rowKey={'id'}></Table>
      <Modal
        open={ismodalOpen}
        title={modalType ? '编辑用户' : '新增用户'}
        onOk={handleOk}
        onCancel={handleCancel}
        okText="确定"
        cancelText="取消"
      >
        <Form
          form={form}
          labelCol={{
            span: 6
          }}
          wrapperCol={{
            span: 18
          }}
          labelAlign="left"
        >
          {modalType === 1 && <Form.Item
            name="id"
            hidden>
            <Input />
          </Form.Item>}
          <Form.Item
            label="姓名"
            name="name"
            rules={[
              {
                required: true,
                message: '请输入姓名'
              }
            ]}
          >
            <Input placeholder="请输入姓名" />
          </Form.Item>
          <Form.Item
            label="年龄"
            name="age"
            rules={[
              {
                required: true,
                message: '请输入年龄'
              }, {
                type: 'number',
                message: '年龄必须是数字'
              }
            ]}
          >
            <InputNumber placeholder="请输入年龄" />
          </Form.Item>
          <Form.Item
            label="性别"
            name="sex"
            rules={[
              {
                required: true,
                message: '性别是必选'
              }
            ]}
          >
            <Select
              placeholder='请选择性别'
              options={[
                { value: 0, label: '男' },
                { value: 1, label: '女' }
              ]}
            />
          </Form.Item>
          <Form.Item
            label="出生日期"
            name="birth"
            rules={[
              {
                required: true,
                message: '请输入出生日期'
              }
            ]}
          >
            <DatePicker placeholder="请选择" format="YYYY/MM/DD" />
          </Form.Item>
          <Form.Item
            label="地址"
            name="addr"
            rules={[
              {
                required: true,
                message: '请填写地址'
              }
            ]}
          >
            <Input placeholder="请填写地址" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}

