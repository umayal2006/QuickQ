import * as React from "react";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";

interface PhoneInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  label: string;
  error?: string;
  value?: string;
  countryCode?: string;
  onChange?: (value: string) => void;
  onCountryCodeChange?: (code: string) => void;
}

const countryCodes = [
  { code: "+91", country: "IN", flag: "🇮🇳" },
  { code: "+1", country: "US", flag: "🇺🇸" },
  { code: "+44", country: "UK", flag: "🇬🇧" },
  { code: "+86", country: "CN", flag: "🇨🇳" },
  { code: "+81", country: "JP", flag: "🇯🇵" },
];

export const PhoneInput = React.forwardRef<HTMLInputElement, PhoneInputProps>(
  ({ label, error, value, countryCode = "+91", onChange, onCountryCodeChange, className, ...props }, ref) => {
    const [isOpen, setIsOpen] = React.useState(false);
    const selectedCountry = countryCodes.find(c => c.code === countryCode) || countryCodes[0];
    
    return (
      <div className="space-y-2">
        <label className="text-sm font-medium text-foreground">
          {label}
        </label>
        <div className="relative flex">
          <div className="relative">
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className={cn(
                "flex h-12 items-center gap-1 rounded-l-lg border border-r-0 border-input bg-secondary px-3",
                "hover:bg-accent transition-colors",
                "focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
              )}
            >
              <span className="text-lg">{selectedCountry.flag}</span>
              <span className="text-sm font-medium">{selectedCountry.code}</span>
              <ChevronDown className="h-4 w-4 text-muted-foreground" />
            </button>
            
            {isOpen && (
              <div className="absolute top-full left-0 z-50 mt-1 w-40 rounded-lg border border-input bg-card shadow-lg animate-scale-in">
                {countryCodes.map((country) => (
                  <button
                    key={country.code}
                    type="button"
                    onClick={() => {
                      onCountryCodeChange?.(country.code);
                      setIsOpen(false);
                    }}
                    className={cn(
                      "flex w-full items-center gap-2 px-3 py-2 text-left hover:bg-accent transition-colors",
                      "first:rounded-t-lg last:rounded-b-lg",
                      country.code === countryCode && "bg-accent"
                    )}
                  >
                    <span className="text-lg">{country.flag}</span>
                    <span className="text-sm">{country.country}</span>
                    <span className="text-sm text-muted-foreground">{country.code}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
          
          <input
            ref={ref}
            type="tel"
            value={value}
            onChange={(e) => onChange?.(e.target.value)}
            className={cn(
              "flex h-12 flex-1 rounded-r-lg border border-input bg-card px-4 py-3 text-base",
              "placeholder:text-muted-foreground",
              "focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:border-primary",
              "disabled:cursor-not-allowed disabled:opacity-50",
              "transition-all duration-200",
              error && "border-destructive focus:ring-destructive",
              className
            )}
            {...props}
          />
        </div>
        {error && (
          <p className="text-sm text-destructive">{error}</p>
        )}
      </div>
    );
  }
);

PhoneInput.displayName = "PhoneInput";
