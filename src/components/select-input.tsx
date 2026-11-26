import { useId } from "react"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

type SelectOption = {
    label: string
    value: string
}

type SelectInputProps = {
    label?: string
    placeholder?: string
    options: SelectOption[]
    onChange?: (value: string) => void
    disabled?: boolean
    defaultValue?: string
}

const SelectInput = ({
    label = "Select an option",
    placeholder = "Select...",
    options,
    onChange,
    disabled = false,
    defaultValue,
}: SelectInputProps) => {
    const id = useId()

    return (
        <div className="group relative w-full">
            {label && (
                <label
                    htmlFor={id}
                    className="bg-background text-foreground absolute start-1 top-0 z-10 block -translate-y-1/2 px-2 text-xs font-medium group-has-disabled:opacity-50"
                >
                    {label}
                </label>
            )}

            <Select
                onValueChange={onChange}
                defaultValue={defaultValue}
                disabled={disabled}
            >
                <SelectTrigger id={id} className="w-full">
                    <SelectValue placeholder={placeholder} />
                </SelectTrigger>
                <SelectContent>
                    {options.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                            {option.label}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
    )
}

export default SelectInput
