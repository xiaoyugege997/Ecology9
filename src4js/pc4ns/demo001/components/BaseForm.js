import React from 'react';
import { inject, observer } from 'mobx-react';
import { observable, action, toJS } from 'mobx';

import { Button, Spin } from 'antd';
import { WeaSwitch, WeaForm } from 'comsMobx';
import { WeaTop, WeaSearchGroup, WeaRightMenu, WeaFormItem, WeaLocaleProvider, WeaNewScroll } from 'ecCom';

<<<<<<< HEAD
import { getSearchs } from '../util'; // 渲染form数据的方法：因为多个页面都会使用，所以抽的公共方法在util中
=======
>>>>>>> master
import data from './data/baseForm';
const { condition } = data;

const getLabel = WeaLocaleProvider.getLabel;

class BaseFormStore {
  @observable form = new WeaForm();
<<<<<<< HEAD
=======
  @action
  getFormParams() {
    return this.form.getFormParams();
  }
>>>>>>> master
}
  
const baseFormStore = new BaseFormStore();

@observer
export default class BaseForm extends React.Component {
  componentWillMount() {
    const { form } = baseFormStore;
    form.initFormFields(condition);
  }

<<<<<<< HEAD
  doSave = () => {
    const { form } = baseFormStore;
    form.validateForm().then(f=>{
      if(f.isValid){
        // 验证通过, 走保存接口
      }else{
        f.showErrors();
      }
    })
=======
  // 渲染form: 一般对form的渲染都统一使用该方法
  getSearchs = () => {
    const { form } = baseFormStore;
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
          title={c.title} // 高级搜索标题
          showGroup={c.defaultshow} // 是否开启面板
          items={items} // 条目数组数据
        />)
    });
    return group;
>>>>>>> master
  }

  doSave = () => {
    const { form } = baseFormStore;
    form.validateForm().then(f=>{
      if(f.isValid){
        // 验证通过, 走保存接口
      }else{
        f.showErrors();
      }
    })
  }
  
  render() {
<<<<<<< HEAD
    const { form } = baseFormStore;
=======
>>>>>>> master
    const btns = [ // 顶部按钮
      <Button
        type='primary'
        onClick={this.doSave}
      >
        {getLabel(86,'保存')}
      </Button>
    ];
    const btnArr = [ // 右键菜单
      {
        key: 'BTN_SAVE',
        icon: <i className='icon-coms-Preservation'/>,
        content : `${getLabel(86,'保存')}`,
        onClick : this.doSave,
      }
    ];
    const collectParams = { // 收藏功能配置
      favname: 'Form表单',
      favouritetype: 1,
      objid: 0,
      link: 'wui/index.html#/ns_demo001/baseForm',
      importantlevel: 1,
    };
    return (
      <WeaRightMenu
        datas={btnArr} // 右键菜单
        collectParams={collectParams} // 收藏功能: 配置之后显示 收藏、帮助、显示页面地址 这3个功能
      >
        <WeaTop
          title="Form表单" // title
          icon={<i className='icon-coms-meeting' />} // 左侧图标
          iconBgcolor='#F14A2D' // 左侧图标背景色
          buttons={btns} // 顶部按钮: 这里是保存按钮，不需要可以不显示
          buttonSpace={10} // 按钮之间的间隔
          showDropIcon={true} // 是否显示右侧下拉按钮
          dropMenuDatas={btnArr} // 下拉菜单（和页面的右键菜单相同）
          dropMenuProps={{ collectParams }} // 收藏功能: 配置之后显示 收藏、帮助、显示页面地址 这3个功能
        >
          <WeaNewScroll height='100%'>
            {getSearchs(form, condition, 1)}
          </WeaNewScroll>
        </WeaTop>
      </WeaRightMenu>
    )
  }
}