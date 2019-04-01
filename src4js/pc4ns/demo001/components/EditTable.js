import React from 'react';
import { inject, observer } from 'mobx-react';
import { observable, action } from 'mobx';

<<<<<<< HEAD
import { Button, Modal } from 'antd';
import { WeaSwitch, WeaForm } from 'comsMobx';
import { WeaTop, WeaTab, WeaTable, WeaRightMenu, WeaDialog, WeaSearchGroup, WeaFormItem } from 'ecCom';

import { getSearchs } from '../util'; // 渲染form数据的方法：因为多个页面都会使用，所以抽的公共方法在util中
import data from './data/editTable'; // table数据
=======
import { Button } from 'antd';
import { WeaForm } from 'comsMobx';
import { WeaTop, WeaTab, WeaTable, WeaRightMenu, WeaDialog } from 'ecCom';

import { getSearchs, doConfirm } from '../util';
import data from './data/baseTable'; // table数据
>>>>>>> master
const { columns, dataSource, condition, dialogCondition } = data;

class EditTableStore {
  @observable form = new WeaForm(); // 高级搜索form
  @observable dialogForm = new WeaForm(); // 新增编辑表单form
<<<<<<< HEAD
=======
  @action
  getFormParams() {
    return this.form.getFormParams();
  }
>>>>>>> master
}
  
const editTableStore = new EditTableStore();

@observer
export default class BaseTable extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      showSearchAd: false,
      datas: dataSource, // table的数据受控
      isCreate: true, // 当前是新增还是编辑
      visible: false, // 新增编辑Dialog显影
      selectedRowKeys: [], // table选择的key
      selectedRows: [], // table选择的行数据
<<<<<<< HEAD
      dialogFormParams: {}, //内部处理数据(此处是因为没有使用后台，转化数据要内部处理下)
=======
>>>>>>> master
    }
  }

  componentWillMount() {
    // 初始化form数据
    const { form, dialogForm } = editTableStore;
    form.initFormFields(condition);
    dialogForm.initFormFields(dialogCondition);
  }

<<<<<<< HEAD
  // 渲染form表单: 一般对form的渲染都统一使用该方法
  getSearchs = (form, condition, col, isCenter) => {
    const { isFormInit } = form;
    const formParams = form.getFormParams();
    let group = [];
    isFormInit && condition && condition.map(c =>{
      let items = [];
      c.items.map(fields => {
        items.push({
          com:(
            <WeaFormItem
              label={`${fields.label}`} // label 标签的文本
              labelCol={{span: `${fields.labelcol}`}} // label标签占一行比例
              wrapperCol={{span: `${fields.fieldcol}`}} // 右侧控件占一行比例
              error={form.getError(fields)} // 错误提示: 处理表单中有必填项,保存的校验
              tipPosition="bottom" // 错误提示的显示位置: top/bottom
            >
              <WeaSwitch
                fieldConfig={fields}
                form={form}
                formParams={formParams}
                onChange={(v, obj) => {// 这里因为没有使用后台数据库，数据内部转换处理下
                  let curParams = this.state.dialogFormParams;
                  if (fields.domkey[0] === 'name') { // 浏览按钮情况-name
                    curParams = {
                      ...curParams,
                      nameId: obj.value,
                      name: obj.valueSpan,
                    }
                  } else if (fields.domkey[0] === 'status') { // 下拉框情况
                    curParams = {
                      ...curParams,
                      statusId: obj.value,
                      status: obj.valueSpan,
                    }
                  } else if (fields.domkey[0] === 'flow') { // 浏览按钮情况-flow
                    curParams = {
                      ...curParams,
                      flowId: obj.value,
                      flow: obj.valueSpan,
                    }
                  } else {
                    curParams = {
                      ...curParams,
                      [fields.domkey[0]]: obj.value,
                    }
                  }
                  this.setState({ dialogFormParams: curParams });
                }}
              />
            </WeaFormItem>),
          colSpan:1,
        })
      });
      group.push(
        <WeaSearchGroup
          col={col} // 高级搜索列布局列数
          needTigger={true} // 是否开启收缩
          title={c.title || ''} // 高级搜索标题
          showGroup={c.defaultshow} // 是否开启面板
          items={items} // 条目数组数据
          center={isCenter || false} // 内容是否居中：一般弹框需要
        />)
    });
    return group;
  }

  // 增加编辑功能，重写columns绑定事件 (从data直接读取事件不好绑定点击事件，所以这里重写渲染)
  getColumns = () => {
    const newColumns = columns.map(v => {
      if (v.dataIndex === 'title') {
        return {
          ...v,
          render: (title, record) => <a style={{ color: '#2db7f5' }} onClick={() => this.onEdit(record)}>{title}</a>
        };
      } else {
        return {...v};
      }
    });
    return newColumns;
  }

  // 高级搜索查询
  onSearch = () => {
    const { form } = editTableStore;
    const formParams = form.getFormParams();
    let curDatas = this.state.datas;
    // 这里只是模拟下标题的过滤 -- 其他数据顾虑同理
=======
  // 高级搜索查询
  onSearch = () => {
    const { form, getFormParams } = editTableStore;
    const formParams = getFormParams();
    let curDatas = this.state.datas;
    // 这里就模拟下标题的过滤
>>>>>>> master
    if (formParams.title !== '') {
      curDatas = curDatas.filter(v => v.title.toUpperCase().indexOf(formParams.title.toUpperCase()) > -1);
    }
    this.setState({
      showSearchAd: false,
      datas: curDatas,
    });
  }

  // 高级搜索重置
  onReset = () => {
    const { form } = editTableStore;
    form.resetForm();
  }
  
  // 高级搜索取消
  onCancel = () => this.setState({ showSearchAd: false })

  // 新增
  onAdd = () => this.setState({ isCreate: true, visible: true })

<<<<<<< HEAD
  // 编辑: 1、编辑弹框带出当前行数据
  onEdit = (record) => {
    const { title, nameId, name, order, statusId, status, flowId, flow } = record;
    const { dialogForm } = editTableStore;
    dialogForm.updateFields({
      title: { // 一般组件form更新方式
        value: title,
      },
      name: { // 更新浏览按钮的值方式特殊一些
        value: nameId,
        valueSpan: name,
        valueObj: [
          {
            id: nameId,
            name: name,
          }
        ]
      },
      order: {
        value: order,
      },
      status: {
        value: statusId,
      },
      flow: {
        value: flowId,
        valueSpan: flow,
        valueObj: [
          {
            id: flowId,
            name: flow,
          }
        ],
      },
    });
    this.setState({
      visible: true,
      isCreate: false,
      dialogFormParams: {
        ...record,
      }
    });
  }

  // 删除: Modal弹框确认，确定删除再删除数据
  onDelete = () => {
    Modal.confirm({
      title: '系统提示',
      content: '确定删除吗?',
      onOk: () => {
        const { selectedRowKeys, datas } = this.state;
        const curDatas = datas.filter(v => selectedRowKeys.indexOf(v.key) < 0);
        this.setState({ datas: curDatas });
      },
    });
  }


  getDate = () => { 
    const nowDate = new Date();
    const year = nowDate.getFullYear();
    const month = nowDate.getMonth() + 1 < 10 ? "0" + (nowDate.getMonth() + 1): nowDate.getMonth() + 1;
    const day = nowDate.getDate() < 10 ? "0" + nowDate.getDate() : nowDate.getDate();
    const dateStr =year + "-" + month + "-" + day; 
    return dateStr;
  }

  // 新增、编辑的保存操作：1、dialogForm校验 2、若通过dialogForm校验： 新增加数据， 编辑改数据 3、关闭弹框，初始化dialogForm数据
  onSave = () => {
    // 一般直接通过 dialogForm.getFormParams()取数据，这里因为没有数据库，直接做的转化，通过存在state的dialogFormParams取数据
    const { dialogForm } = editTableStore;
    dialogForm.validateForm().then(action(f=>{
      if(f.isValid){
        // 验证通过
        const { dialogFormParams, isCreate, datas } = this.state;
        let curDatas = [];
        const myDate = new Date();
        const time = myDate.toLocaleDateString().split('/').join('-');
        if (isCreate) {// 新增：datas加上新增的数据
          curDatas = [
            ...datas,
            {
              ...dialogFormParams,
              key: Math.random().toString(36).substr(2, 6), // 模拟新增的时候，随机生成key
              time: this.getDate(), // 拼接创建日期字段为今天
            },
          ];
        } else { // 编辑：当前的dialogForm的数据 替换掉 之前的
          curDatas = datas.map(v => {
            if (v.key === dialogFormParams.key) {
              return { ...dialogFormParams };
            } else {
              return { ...v };
            }
          });
        }
        this.setState({ datas: curDatas });
        this.onDialogCancel();
      }else{
        f.showErrors();
      }
    }));
  }

  // 弹框关闭操作: 1、弹框隐藏 2、弹框内的form数据重置为初始状态
  onDialogCancel = () => {
    editTableStore.dialogForm.resetForm();
    this.setState({ visible: false });
=======
  // 删除
  onDelete = () => {
    doConfirm('确定删除吗?', () => {
      const { selectedRowKeys, datas } = this.state;
      const curDatas = datas.filter(v => selectedRowKeys.indexOf(v.key) < 0);
      this.setState({ datas: curDatas });
    });
  }

  onRowClick = (record, index) => {

>>>>>>> master
  }
  
  render() {
    const { form, dialogForm } = editTableStore;
    const { datas, isCreate, visible, selectedRowKeys } = this.state;
    const btns = [ // 顶部按钮
      <Button type='primary' onClick={this.onAdd}>新增</Button>,
      <Button type='primary' onClick={this.onDelete} disabled={selectedRowKeys.length === 0}>批量删除</Button>,
    ];
    const btnArr = [ // 右键菜单
      {
        key: 'BTN_ADD',
        icon: <i className='icon-coms-Add-to-o'/>,
        content : '新增',
        onClick : this.onAdd,
      },
      {
        key: 'BTN_DEL',
        icon: <i className='icon-coms-delete'/>,
        content : '批量删除',
        onClick : this.onDelete,
        disabled: selectedRowKeys.length === 0,
      }
    ];
    const collectParams = { // 收藏功能配置
      favname: '带增删改表单',
      favouritetype: 1,
      objid: 0,
      link: 'wui/index.html#/ns_demo001/editTable',
      importantlevel: 1,
    };
    const adBtn = [ // 高级搜索内部按钮
      <Button type="primary" onClick={this.onSearch}>搜索</Button>,
      <Button type="ghost" onClick={this.onReset}>重置</Button>,
      <Button type="ghost" onClick={this.onCancel}>取消</Button>,
    ];
    return (
      <div style={{ height: '100%' }}>
        <WeaRightMenu
          datas={btnArr} // 右键菜单
          collectParams={collectParams} // 收藏功能: 配置之后显示 收藏、帮助、显示页面地址 这3个功能
        >
          <WeaTop
            title="表单-增删改" // 文字
            icon={<i className='icon-coms-meeting' />} // 左侧图标
            iconBgcolor='#F14A2D' // 左侧图标背景色
            buttons={btns} // 顶部按钮: 这里是保存按钮，不需要可以不显示
            buttonSpace={10} // 按钮之间的间隔
            showDropIcon={true} // 是否显示右侧下拉按钮
            dropMenuDatas={btnArr} // 下拉菜单（和页面的右键菜单相同）
            dropMenuProps={{ collectParams }} // 收藏功能: 配置之后显示 收藏、帮助、显示页面地址 这3个功能
          >
            <WeaTab
              searchType={['base', 'advanced']} // base：基础搜索框 advanced：显示高级搜索按钮
              showSearchAd={this.state.showSearchAd} // 是否展开高级搜索面板
              setShowSearchAd={bool => this.setState({ showSearchAd: bool })} //高级搜索面板受控
              searchsAd={getSearchs(form, condition, 2)} // 高级搜索内部数据
              buttonsAd={adBtn} // 高级搜索内部按钮
              onSearch={this.onSearch} // 点搜索按钮时的回调
              onSearchChange={v => form.updateFields({ title: v })} // 在搜索框中输入的文字改变时的回调: 这里需要同步高级搜索和外部搜索框的值
              searchsBaseValue={form.getFormParams().title} // 外部input搜索值受控: 这里和高级搜索的title同步
            />
            <WeaTable
<<<<<<< HEAD
              columns={this.getColumns()} // 表格列的配置描述
=======
              columns={columns} // 表格列的配置描述
>>>>>>> master
              dataSource={datas} // 数据数组
              rowSelection={{ // 通过 rowSelection 对象表明需要行选择
                onChange: (selectedRowKeys, selectedRows) => this.setState({ selectedRowKeys, selectedRows }),
              }}
<<<<<<< HEAD
=======
              onRowClick={this.onRowClick.bind(this)} // 处理行点击事件
>>>>>>> master
            />
          </WeaTop>
        </WeaRightMenu>
        <WeaDialog
          style={{width: 750, height: 248 }} // Dialog宽高
          title={isCreate ? '新建' : '编辑' } // Dialog标题
          icon='icon-coms-meeting' // Dialog顶部标题的图标
          iconBgcolor='#F14A2D' // Dialog顶部标题的图标的背景色
          visible={visible} // Dialog显影
<<<<<<< HEAD
          buttons={[<Button type='primary' onClick={this.onSave}>保存</Button>,]} // Dialog 底部操作按钮
          onCancel={this.onDialogCancel} // 关闭 Dialog 时的回调函数
=======
          buttons={[<Button type='primary' onClick={this.doSave}>保存</Button>,]} // Dialog 底部操作按钮
          onCancel={() => this.setState({ visible: false })} // 关闭 Dialog 时的回调函数
>>>>>>> master
          moreBtn={{ // ‘更多’按钮参数配置, 具体参数使用查看 WeaMoreButton 文档
            datas: [{
              key: 'BTN_SAVE',
              icon: <i className='icon-coms-Preservation'/>,
              content : '保存',
<<<<<<< HEAD
              onClick : this.onSave,
=======
              onClick : this.doSave,
>>>>>>> master
            }],
            collectParams: collectParams
          }}
        >
          {// 弹框内部渲染数据
<<<<<<< HEAD
            this.getSearchs(dialogForm, dialogCondition, 1, true)
=======
            getSearchs(dialogForm, dialogCondition, 1, true)
>>>>>>> master
          }
        </WeaDialog>
      </div>
    )
  }
}