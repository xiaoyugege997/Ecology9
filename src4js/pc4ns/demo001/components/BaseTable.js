import React from 'react';
import { inject, observer } from 'mobx-react';
import { observable, action } from 'mobx';

import { Button } from 'antd';
import { WeaSwitch, WeaForm } from 'comsMobx';
import { WeaTop, WeaTab, WeaSearchGroup, WeaFormItem, WeaTable } from 'ecCom';

import data from './data/baseTable'; // table数据
<<<<<<< HEAD
import { getSearchs } from '../util'; // 渲染form数据的方法：因为多个页面都会使用，所以抽的公共方法在util中
=======
>>>>>>> master
const { columns, dataSource, condition } = data;

class BaseTableStore {
  @observable form = new WeaForm(); // 高级搜索form
<<<<<<< HEAD
=======
  @action
  getFormParams() { // 获取高级搜索form数据
    return this.form.getFormParams();
  }
>>>>>>> master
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

<<<<<<< HEAD
  // 高级搜索查询
  onSearch = () => {
    const { form } = baseTableStore;
    const formParams = form.getFormParams();
    let curDatas = this.state.datas;
    // 这里只是模拟下标题的过滤 -- 其他数据顾虑同理
=======
  // 渲染高级搜索form: 一般对form的渲染都统一使用该方法
  getSearchs = () => {
    const { form } = baseTableStore;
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
              />
            </WeaFormItem>),
          colSpan:1,
        })
      });
      group.push(
        <WeaSearchGroup
          col={2} // 高级搜索列布局列数：这里2列显示
          needTigger={true} // 是否开启收缩	
          //title={c.title} // 高级搜索标题： 一般只有一个组的时候不需要显示
          showGroup={c.defaultshow} // 是否开启面板
          items={items} // 条目数组数据
        />)
    });
    return group;
  }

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
    const { form } = baseTableStore;
    form.resetForm();
  }
  
  // 高级搜索取消
  onCancel = () => this.setState({ showSearchAd: false })
  
  render() {
    const { form } = baseTableStore;
    const { datas } = this.state;
    const adBtn = [ // 高级搜索内部按钮
      <Button type="primary" onClick={this.onSearch}>搜索</Button>,
      <Button type="ghost" onClick={this.onReset}>重置</Button>,
      <Button type="ghost" onClick={this.onCancel}>取消</Button>,
    ];
    return (
      <div>
        <WeaTop
          title="表单-高级搜搜" // 文字
          icon={<i className='icon-coms-meeting' />} // 左侧图标
          iconBgcolor='#F14A2D' // 左侧图标背景色
        >
          <WeaTab
            searchType={['base', 'advanced']} // base：基础搜索框 advanced：显示高级搜索按钮
            showSearchAd={this.state.showSearchAd} // 是否展开高级搜索面板
            setShowSearchAd={bool => this.setState({ showSearchAd: bool })} //高级搜索面板受控
<<<<<<< HEAD
            searchsAd={getSearchs(form, condition, 2)} // 高级搜索内部数据
=======
            searchsAd={this.getSearchs()} // 高级搜索内部数据
>>>>>>> master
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
      </div>
    )
  }
}