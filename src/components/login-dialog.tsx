'use client'
import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Cookies from 'js-cookie'
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

export function LoginDialog() {
    const router = useRouter();
    const [username, setUsername] = useState<string | undefined>('')
    const [password, setPassword] = useState<string | undefined>('')

    useEffect(() => {
        if (!username && !password) {
            setUsername(Cookies.get('username'));
            setPassword(Cookies.get('password'));
        } else {
            Cookies.set('username', username || '', { expires: 7 });
            Cookies.set('password', password || '', { expires: 7 });
        }

        return () => {

        }
    }, [username, password])

    const handleClose = (state: boolean) => {
        if (!state) {
            router.refresh();
        }
    }

    return (
        <Dialog onOpenChange={handleClose}>
            <DialogTrigger asChild>
                <Button variant="outline">Login</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Edit Credentials</DialogTitle>
                    <DialogDescription>
                        Make changes to your credentials here. Click save when you&apos;re
                        done.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4">
                    <div className="grid gap-3">
                        <Label htmlFor="name-1">Username</Label>
                        <Input id="name-1" name="name" placeholder="Username" value={username ? username : ''} onChange={e => { setUsername(e.target.value) }} />
                    </div>
                    <div className="grid gap-3">
                        <Label htmlFor="username-1">Password</Label>
                        <Input id="username-1" name="username" placeholder="Password" type="password" value={password ? password : ''} onChange={e => setPassword(e.target.value)} />
                    </div>
                </div>
                {/* <DialogFooter>
                    <DialogClose asChild>
                        <Button variant="outline">Cancel</Button>
                    </DialogClose>
                    <Button type="submit">Save changes</Button>
                </DialogFooter> */}
            </DialogContent>
        </Dialog>
    )
}
