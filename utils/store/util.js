export default {
	//用户信息
	user: [],
	//定位坐标
	position: [],
	//定位地址信息
	userPosition:'',
	//保存用户信息
	setUser(data) {
		this.user = data
	},
	//保存坐标
	setPosition(data) {
		this.position = data
	},
	//保存定位地址信息
	setUserPosition(data){
		this.userPosition = data
	}
}
