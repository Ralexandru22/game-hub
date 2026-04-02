import axios from "axios";

export default axios.create({
    baseURL:'https://api.rawg.io/api',
    params: {
        key: '7ec151c30ef9407a98eca2568b1bf626'
    }
})