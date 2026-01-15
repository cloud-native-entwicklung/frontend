import {MatDialog, MatDialogRef} from '@angular/material/dialog';
import {of} from 'rxjs';
import {ComponentFixture, TestBed} from '@angular/core/testing';
import {DeleteButtonComponent} from '@app/shared';
import {describe, it, expect, beforeEach, vi} from 'vitest';

describe(DeleteButtonComponent.name, () => {

  let fixture: ComponentFixture<DeleteButtonComponent>;
  let componentInstance: DeleteButtonComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeleteButtonComponent],
      providers: [MatDialog],
    }).compileComponents();
    fixture = TestBed.createComponent(DeleteButtonComponent);
    componentInstance = fixture.componentInstance;
  });

  it('should create the component', () => {
    expect(componentInstance).toBeTruthy();
  });

  it('should emit without confirm dialog', () => {
    const dialogSpy = vi
      .spyOn(TestBed.inject<MatDialog>(MatDialog), 'open')
      .mockReturnValue({
        afterClosed: () => of(true),
      } as unknown as MatDialogRef<unknown, unknown>);
    let emitted = false;
    const nativeElement = fixture.nativeElement as HTMLElement;

    componentInstance.deleteButtonClicked.subscribe(() => (emitted = true));
    nativeElement.querySelector('button')?.click();

    expect(dialogSpy).not.toHaveBeenCalled();
    expect(emitted).toEqual(true);
  });

  it('should emit with confirm dialog', () => {
    const dialogSpy = vi
      .spyOn(TestBed.inject<MatDialog>(MatDialog), 'open')
      .mockReturnValue({
        afterClosed: () => of(true),
      } as unknown as MatDialogRef<unknown, unknown>);
    let emitted = false;
    const nativeElement = fixture.nativeElement as HTMLElement;

    fixture.componentRef.setInput('withConfirm', true);
    componentInstance.deleteButtonClicked.subscribe(() => (emitted = true));

    nativeElement.querySelector('button')?.click();

    expect(emitted).toEqual(true);
    expect(dialogSpy).toHaveBeenCalledTimes(1);
  });

  it('should not emit with confirm dialog', () => {
    const dialogSpy = vi
      .spyOn(TestBed.inject<MatDialog>(MatDialog), 'open')
      .mockReturnValue({
        afterClosed: () => of(false),
      } as unknown as MatDialogRef<unknown, unknown>);
    let emitted = false;
    const nativeElement = fixture.nativeElement as HTMLElement;

    fixture.componentRef.setInput('withConfirm', true);
    componentInstance.deleteButtonClicked.subscribe(() => (emitted = true));
    nativeElement.querySelector('button')?.click();

    expect(emitted).toEqual(false);
    expect(dialogSpy).toHaveBeenCalledTimes(1);
  });
});
