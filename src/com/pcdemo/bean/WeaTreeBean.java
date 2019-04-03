package com.pcdemo.bean;

import java.util.List;
import java.util.Map;

/*
 * @Author      :wyl
 * @Date        :2019/4/3  11:47
 * @Version 1.0 :
 * @Description :属性结构基类
 **/
public class WeaTreeBean {

    private String id;  // 节点唯一标识，作为key值。

    private String nodeid; // 节点唯一标识，作为key值(没设置的情况下取id)。 注意： 在单多选模式下，节点的id或者nodeid必须唯一（选中受控）

    private String name; // 名称

    private String icon;  // 图标展示

    private String isVirtual; // 禁止节点拖拽

    private String pid;

    private Boolean canClick = true;

    private Boolean isParent = true;

    private Boolean dragDisabled = true;

    private Boolean selected = false;

    private String type;

    private List<Map<String,Object>> ops; // 节点可以自定义操作

    private List<WeaTreeBean> subs; // 子节点


    public WeaTreeBean(String id, String nodeid, String name, String icon) {
        this.id = id;
        this.nodeid = nodeid;
        this.name = name;
        this.icon = icon;
    }

    public String getId() {
        return id;
    }

    public WeaTreeBean setId(String id) {
        this.id = id;
        return this;
    }

    public String getNodeid() {
        return nodeid;
    }

    public WeaTreeBean setNodeid(String nodeid) {
        this.nodeid = nodeid;
        return this;
    }

    public String getName() {
        return name;
    }

    public WeaTreeBean setName(String name) {
        this.name = name;
        return this;
    }

    public String getIcon() {
        return icon;
    }

    public WeaTreeBean setIcon(String icon) {
        this.icon = icon;
        return this;
    }

    public String getIsVirtual() {
        return isVirtual;
    }

    public WeaTreeBean setIsVirtual(String isVirtual) {
        this.isVirtual = isVirtual;
        return this;
    }

    public String getPid() {
        return pid;
    }

    public WeaTreeBean setPid(String pid) {
        this.pid = pid;
        return this;
    }

    public Boolean getCanClick() {
        return canClick;
    }

    public WeaTreeBean setCanClick(Boolean canClick) {
        this.canClick = canClick;
        return this;
    }

    public Boolean getParent() {
        return isParent;
    }

    public WeaTreeBean setParent(Boolean parent) {
        isParent = parent;
        return this;
    }

    public Boolean getDragDisabled() {
        return dragDisabled;
    }

    public WeaTreeBean setDragDisabled(Boolean dragDisabled) {
        this.dragDisabled = dragDisabled;
        return this;
    }

    public Boolean getSelected() {
        return selected;
    }

    public WeaTreeBean setSelected(Boolean selected) {
        this.selected = selected;
        return this;
    }

    public List<Map<String, Object>> getOps() {
        return ops;
    }

    public WeaTreeBean setOps(List<Map<String, Object>> ops) {
        this.ops = ops;
        return this;
    }

    public List<WeaTreeBean> getSubs() {
        return subs;
    }

    public WeaTreeBean setSubs(List<WeaTreeBean> subs) {
        this.subs = subs;
        return this;
    }

    public String getType() {
        return type;
    }

    public WeaTreeBean setType(String type) {
        this.type = type;
        return this;
    }
}
