class APIUtils {
    constructor(context, loginpayload) {
        this.context = context;
        this.loginpayload = loginpayload;

    }
    async get_token() {
        const login_resonse = await this.context.post("https://rahulshettyacademy.com/api/ecom/auth/login", { data: this.loginpayload });
        const login_json = await login_resonse.json();
        const token = login_json.token;
        console.log(token);
        return token;
    }
    async create_order(order_payload) {
        let response = {};
        response.token = await this.get_token();
        const order_response = await this.context.post("https://rahulshettyacademy.com/api/ecom/order/create-order", {
            data: order_payload,
            headers: {
                'Authorization': response.token,
                'Content-type': 'application/json',
            }
        });
        const order_json = await order_response.json();
        console.log(order_json)
        const order_id = order_json.orders[0];
        response.order_id = order_id;
        return response;


    }
}
module.exports = { APIUtils };
