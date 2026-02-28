import {useState} from "react";

type FormStatus = 'idle' | 'loading' | 'success' | 'network-error' | 'server-error'

export const useSubmitForm = (text: string) => {
    const [status, setStatus] = useState<FormStatus>('idle')

    const submitForm = async () => {
        setStatus("loading")
        try {
            const response = await fetch('/api/send-form', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    text: text
                })
            })
            if (!response.ok) {
                if (response.status >= 500) {
                    setStatus('server-error')
                } else {
                    setStatus('network-error')
                }
                return
            }
            setStatus('success')
        } catch (e) {
            setStatus('network-error')
        }
        setTimeout(() => {
            setStatus('idle')
        }, 4000)
    }
    return {submitForm, status}
}