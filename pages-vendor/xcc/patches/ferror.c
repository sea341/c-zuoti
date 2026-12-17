#include "stdio.h"

// WASI libc compatibility shim: xcc's libc does not track stream error flags yet.
int ferror(FILE *fp) {
  (void)fp;
  return 0;
}
