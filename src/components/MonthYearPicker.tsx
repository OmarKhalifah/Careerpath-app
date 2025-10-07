import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

interface MonthYearPickerProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

const months = [
  { value: '01', label: 'Jan' },
  { value: '02', label: 'Feb' },
  { value: '03', label: 'Mar' },
  { value: '04', label: 'Apr' },
  { value: '05', label: 'May' },
  { value: '06', label: 'Jun' },
  { value: '07', label: 'Jul' },
  { value: '08', label: 'Aug' },
  { value: '09', label: 'Sep' },
  { value: '10', label: 'Oct' },
  { value: '11', label: 'Nov' },
  { value: '12', label: 'Dec' }
];

const currentYear = new Date().getFullYear();
const years = Array.from({ length: 50 }, (_, i) => currentYear - i + 5);

export function MonthYearPicker({ value, onChange, placeholder = 'Select date' }: MonthYearPickerProps) {
  // Parse value (format: "Jan 2023" or "2023-01" or empty)
  const parseValue = (val: string) => {
    if (!val) return { month: '', year: '' };
    
    // Handle "Jan 2023" format
    if (val.includes(' ')) {
      const [monthStr, yearStr] = val.split(' ');
      const monthObj = months.find(m => m.label === monthStr);
      return { month: monthObj?.value || '', year: yearStr };
    }
    
    // Handle "2023-01" format
    if (val.includes('-')) {
      const [yearStr, monthStr] = val.split('-');
      return { month: monthStr, year: yearStr };
    }
    
    return { month: '', year: '' };
  };

  const { month, year } = parseValue(value);

  const handleMonthChange = (newMonth: string) => {
    if (year) {
      const monthObj = months.find(m => m.value === newMonth);
      onChange(`${monthObj?.label} ${year}`);
    } else {
      // Store temporarily until year is selected
      const monthObj = months.find(m => m.value === newMonth);
      onChange(monthObj?.label || '');
    }
  };

  const handleYearChange = (newYear: string) => {
    if (month) {
      const monthObj = months.find(m => m.value === month);
      onChange(`${monthObj?.label} ${newYear}`);
    } else if (value && !value.includes(' ')) {
      // User selected month label only, now adding year
      onChange(`${value} ${newYear}`);
    } else {
      onChange(newYear);
    }
  };

  return (
    <div className="grid grid-cols-2 gap-2">
      <Select value={month} onValueChange={handleMonthChange}>
        <SelectTrigger>
          <SelectValue placeholder="Month" />
        </SelectTrigger>
        <SelectContent>
          {months.map((m) => (
            <SelectItem key={m.value} value={m.value}>
              {m.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={year} onValueChange={handleYearChange}>
        <SelectTrigger>
          <SelectValue placeholder="Year" />
        </SelectTrigger>
        <SelectContent>
          {years.map((y) => (
            <SelectItem key={y} value={y.toString()}>
              {y}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}