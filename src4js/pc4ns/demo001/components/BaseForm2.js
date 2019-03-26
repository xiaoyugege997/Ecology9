import React from 'react';
import { inject, observer } from 'mobx-react';
import { observable, action, toJS } from 'mobx';

import { Button, Spin } from 'antd';
import { WeaSwitch, WeaForm } from 'comsMobx';
import { WeaTop, WeaSearchGroup, WeaRightMenu, WeaFormItem, WeaLocaleProvider, WeaNewScroll } from 'ecCom';

import data from './data/data_baseForm';

const getLabel = WeaLocaleProvider.getLabel;

class BaseFormStore {
  @observable form = new WeaForm();
  @action
  getFormParams() {
    return this.form.getFormParams();
  }
}
  
const baseFormStore = new BaseFormStore();

@observer
export default class BaseForm extends React.Component {
  componentWillMount() {
    const { form } = baseFormStore;
    console.log(11, toJS(data.condition))
    form.initFormFields(toJS(data.condition));
  }

  // 渲染form: 一般对form的渲染都统一使用该方法
  getSearchs = () => {
    const { form } = baseFormStore;
    const { isFormInit } = form;
    const datas = toJS(data.condition);
    const formParams = form.getFormParams();
    let group = [];
    isFormInit && datas && datas.map(c =>{
      let items = [];
      c.items.map(fields => {
        items.push({
          com:(
            <WeaFormItem
              label={`${fields.label}`}
              labelCol={{span: `${fields.labelcol}`}}
              wrapperCol={{span: `${fields.fieldcol}`}}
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
          col={1}
          needTigger={true}
          title={c.title}
          showGroup={c.defaultshow}
          items={items}
        />)
    });
    return group;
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
            {this.getSearchs()}
          </WeaNewScroll>
        </WeaTop>
      </WeaRightMenu>
    )
  }
}