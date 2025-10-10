const Input = ({placeHolder,Type='text',onInput,...rest}) => {
    return(
        <div className="relative group w-full ">
            <input 
            onInput={onInput}
            className="md:text-xl focus:outline-none focus:border-[#008080]  border w-full rounded-sm border-gray-300 md:px-3 md:py-3 px-2 py-2 peer" 
            placeholder=" "
            {...rest}
            type={Type}
        />
        <label className="absolute left-3 top-2 lg:top-4 text-gray-400 bg-white px-1 transition-all duration-300 pointer-events-none
                   peer-focus:-top-2 peer-focus:text-[#008080] peer-focus:text-sm
                   peer-[&:not(:placeholder-shown)]:-top-2 peer-[&:not(:placeholder-shown)]:text-[#008080] peer-[&:not(:placeholder-shown)]:text-sm">
            {placeHolder}
        </label>
        </div>
        
    )
}
export default Input