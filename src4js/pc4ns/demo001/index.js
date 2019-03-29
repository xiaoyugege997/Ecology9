import React from 'react';
import Route from 'react-router/lib/Route';
import { WeaLocaleProvider } from 'ecCom'

import BaseForm from './components/BaseForm';
import BaseTable from './components/BaseTable';
import EditTable from './components/EditTable';
import stores from './stores';
import './style';

// 读取系统多语言配置
let getLocaleLabel = WeaLocaleProvider.getLocaleLabel.bind(this, 'ns_demo001');

// 不需要读取系统多语言
getLocaleLabel = function(nextState, replace, callback) { callback();};

const Home = props => props.children;

const Routes = (
  <Route key='ns_demo001' path='ns_demo001' onEnter={getLocaleLabel} component={Home}>
    <Route key='baseForm' path='baseForm' component={BaseForm} />
    <Route key='baseTable' path='baseTable' component={BaseTable} />
    <Route key='editTable' path='editTable' component={EditTable} />
  </Route>
);

module.exports = {
  Route: Routes,
  store: stores,
};
