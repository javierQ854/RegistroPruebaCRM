const Button = ({texto})=>{
    return(
        <button type="submit" className="cursor-pointer rounded px-2 py-1 border border-[#008080] text-[#008080]">
            {texto}
        </button>
    )
}
export default Button