import React from 'react';
import { inject, observer } from 'mobx-react';
import { observable, action } from 'mobx';

import { Button } from 'antd';
import { WeaForm } from 'comsMobx';
import { WeaRightMenu, WeaTop, WeaTab, WeaTable } from 'ecCom';

import data from './data/baseTable'; // table数据
import { getSearchs } from '../util'; // 渲染form数据的方法：因为多个页面都会使用，所以抽的公共方法在util中
const { columns, dataSource, condition } = data;

class BaseTableStore {
  @observable form = new WeaForm(); // 高级搜索form
}
  
const baseTableStore = new BaseTableStore();

@observer
export default class BaseTable extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      showSearchAd: false,
      datas: dataSource, // table的数据受控
    }
  }

  componentWillMount() {
     // 初始化form数据
    const { form } = baseTableStore;
    form.initFormFields(condition);
  }

  // 高级搜索查询
  onSearch = () => {
    const { form } = baseTableStore;
    const formParams = form.getFormParams();
    let curDatas = this.state.datas;
    // 这里只是模拟下标题的过滤 -- 其他数据顾虑同理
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
    const { form } = baseTableStore;
    form.resetForm();
  }
  
  // 高级搜索取消
  onCancel = () => this.setState({ showSearchAd: false })
  
  render() {
    const { form } = baseTableStore;
    const { datas } = this.state;
    const collectParams = { // 收藏功能配置
      favname: '基础列表',
      favouritetype: 1,
      objid: 0,
      link: 'wui/index.html#/ns_demo001/baseTable',
      importantlevel: 1,
    };
    const adBtn = [ // 高级搜索内部按钮
      <Button type="primary" onClick={this.onSearch}>搜索</Button>,
      <Button type="ghost" onClick={this.onReset}>重置</Button>,
      <Button type="ghost" onClick={this.onCancel}>取消</Button>,
    ];
    return (
      <WeaRightMenu
        datas={[]} // 右键菜单
        collectParams={collectParams} // 收藏功能: 配置之后显示 收藏、帮助、显示页面地址 这3个功能
      >
        <WeaTop
          title="基础列表" // 文字
          icon={<i className='icon-coms-meeting' />} // 左侧图标
          iconBgcolor='#F14A2D' // 左侧图标背景色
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
          />
        </WeaTop>
      </WeaRightMenu>
    )
  }
}