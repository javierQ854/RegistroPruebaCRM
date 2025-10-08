const Input = ({placeHolder,...rest}) => {
    return(
        <input 
            className="border rounded-sm border-gray-300 px-2 py-2" 
            placeholder={placeHolder}
            {...rest}
        />
    )
}
export default Input