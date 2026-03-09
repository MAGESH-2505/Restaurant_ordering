import { Directive, ElementRef, Input, OnChanges, Renderer2 } from '@angular/core';

// Highlight recommended items directive
@Directive({
  selector: '[appHighlightRecommended]',
  standalone: true
})
export class HighlightRecommendedDirective implements OnChanges {
  @Input() appHighlightRecommended: boolean = false;

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngOnChanges(): void {
    if (this.appHighlightRecommended) {
      this.renderer.addClass(this.el.nativeElement, 'recommended-item');
      this.renderer.setStyle(this.el.nativeElement, 'border', '2px solid #ff6b35');
      this.renderer.setStyle(this.el.nativeElement, 'box-shadow', '0 4px 15px rgba(255,107,53,0.2)');
    } else {
      this.renderer.removeClass(this.el.nativeElement, 'recommended-item');
      this.renderer.removeStyle(this.el.nativeElement, 'border');
      this.renderer.removeStyle(this.el.nativeElement, 'box-shadow');
    }
  }
}

// Highlight discounted items directive
@Directive({
  selector: '[appHighlightDiscount]',
  standalone: true
})
export class HighlightDiscountDirective implements OnChanges {
  @Input() appHighlightDiscount: boolean = false;

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngOnChanges(): void {
    if (this.appHighlightDiscount) {
      this.renderer.addClass(this.el.nativeElement, 'discounted-item');
    } else {
      this.renderer.removeClass(this.el.nativeElement, 'discounted-item');
    }
  }
}
