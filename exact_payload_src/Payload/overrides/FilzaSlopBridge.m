#import <Foundation/Foundation.h>
#import "MCMFilzaIntegration.h"
#include <stdlib.h>
#include <string.h>

void FilzaSlopBootstrap(void) {
    MCMFilzaStart();
}
char *FilzaSlopCopyRoot(void) {
    NSString *path = MCMFilzaVirtualRoot();
    return path.length ? strdup(path.fileSystemRepresentation) : NULL;
}
void FilzaSlopFreeRoot(char *path) {
    if (path) free(path);
}
