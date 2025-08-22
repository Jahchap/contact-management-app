import {
  ParseFilePipe,
  FileValidator,
  FileTypeValidator,
  MaxFileSizeValidator,
} from '@nestjs/common';

export const imageValidationPipe = (
  v?: FileValidator[] | FileValidator,
): ParseFilePipe => {
  let validators: FileValidator[] = [
    new FileTypeValidator({
      fileType: 'image/(jpeg|jpg|png)',
      skipMagicNumbersValidation: true,
    }),
    new MaxFileSizeValidator({ maxSize: 1024 * 1024 * 5 }),
  ];

  if (v) {
    if (Array.isArray(v) && v?.length) {
      validators = v.concat(validators);
    }

    if (v instanceof FileValidator) validators.unshift(v);
  }

  return new ParseFilePipe({ validators, fileIsRequired: false });
};
