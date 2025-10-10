import { Loader2, CheckCircle2, XCircle } from "lucide-react";


const LoadingModal = ({show,message,status})=>{
    if(!show) return null
    const renderIcon = () => {
        switch (status) {
          case "success":
            return <CheckCircle2 className="w-10 h-10 text-green-500 animate-bounce" />;
          case "error":
            return <XCircle className="w-10 h-10 text-red-500 animate-bounce" />;
          default:
            return <Loader2 className="w-10 h-10 text-[#008080] animate-spin" />;
        }
      };
    return(
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
            <div className="bg-white p-6 rounded-2xl shadow-xl text-center space-y-3 w-72">
                <div className="flex justify-center">{renderIcon()}</div>
                <p className="text-lg font-medium">{message}</p>
            </div>
        </div>
    )
}

export default LoadingModal