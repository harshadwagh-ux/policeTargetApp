import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'coordinate',
  standalone: true,
})
export class CoordinatePipe implements PipeTransform {
  transform(value: number): string {
    return Number.isFinite(value) ? value.toFixed(5) : String(value);
  }
}
