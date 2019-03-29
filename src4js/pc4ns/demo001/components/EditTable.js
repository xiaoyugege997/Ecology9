import React from 'react';
import { inject, observer } from 'mobx-react';
import { observable, action } from 'mobx';

import { Button } from 'antd';
import { WeaForm } from 'comsMobx';
import { WeaTop, WeaTab, WeaTable, WeaRightMenu, WeaDialog } from 'ecCom';

import { getSearchs, doConfirm } from '../util';
import data from './data/baseTable'; // table数据
const { columns, dataSource, condition, dialogCondition } = data;

class EditTableStore {
  @observable form = new WeaForm(); // 高级搜索form
  @observable dialogForm = new WeaForm(); // 新增编辑表单form
  @action
  getFormParams() {
    return this.form.getFormParams();
  }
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
    }
  }

  componentWillMount() {
    // 初始化form数据
    const { form, dialogForm } = editTableStore;
    form.initFormFields(condition);
    dialogForm.initFormFields(dialogCondition);
  }

  // 高级搜索查询
  onSearch = () => {
    const { form, getFormParams } = editTableStore;
    const formParams = getFormParams();
    let curDatas = this.state.datas;
    // 这里就模拟下标题的过滤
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

  // 删除
  onDelete = () => {
    doConfirm('确定删除吗?', () => {
      const { selectedRowKeys, datas } = this.state;
      const curDatas = datas.filter(v => selectedRowKeys.indexOf(v.key) < 0);
      this.setState({ datas: curDatas });
    });
  }

  onRowClick = (record, index) => {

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
              columns={columns} // 表格列的配置描述
              dataSource={datas} // 数据数组
              rowSelection={{ // 通过 rowSelection 对象表明需要行选择
                onChange: (selectedRowKeys, selectedRows) => this.setState({ selectedRowKeys, selectedRows }),
              }}
              onRowClick={this.onRowClick.bind(this)} // 处理行点击事件
            />
          </WeaTop>
        </WeaRightMenu>
        <WeaDialog
          style={{width: 750, height: 248 }} // Dialog宽高
          title={isCreate ? '新建' : '编辑' } // Dialog标题
          icon='icon-coms-meeting' // Dialog顶部标题的图标
          iconBgcolor='#F14A2D' // Dialog顶部标题的图标的背景色
          visible={visible} // Dialog显影
          buttons={[<Button type='primary' onClick={this.doSave}>保存</Button>,]} // Dialog 底部操作按钮
          onCancel={() => this.setState({ visible: false })} // 关闭 Dialog 时的回调函数
          moreBtn={{ // ‘更多’按钮参数配置, 具体参数使用查看 WeaMoreButton 文档
            datas: [{
              key: 'BTN_SAVE',
              icon: <i className='icon-coms-Preservation'/>,
              content : '保存',
              onClick : this.doSave,
            }],
            collectParams: collectParams
          }}
        >
          {// 弹框内部渲染数据
            getSearchs(dialogForm, dialogCondition, 1, true)
          }
        </WeaDialog>
      </div>
    )
  }
}