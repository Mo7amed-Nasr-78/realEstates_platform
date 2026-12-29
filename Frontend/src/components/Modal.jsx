import { Dialog, DialogContent } from "@/components/ui/dialog";

function Modal({ children }) {
    return (
        <Dialog open>
            <DialogContent showCloseButton={false} className="max-h-[92vh] max-w-5xl overflow-y-auto border-0 bg-transparent p-0 shadow-none">
                {children}
            </DialogContent>
        </Dialog>
    )
}

export default Modal;
