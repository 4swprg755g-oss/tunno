#ifndef PATCHFINDER_H
#define PATCHFINDER_H
#include <stdint.h>
uint64_t zjh8_(uint64_t base);
uint64_t container_query_create(uint64_t base);
uint64_t container_query_set_class(uint64_t base);
uint64_t container_query_set_group_identifiers(uint64_t base);
uint64_t container_query_operation_set_flags(uint64_t base);
uint64_t container_query_operation_set_part(uint64_t base);
uint64_t container_query_get_single_result(uint64_t base);
uint64_t container_query_free(uint64_t base);
uint64_t container_copy_sandbox_token(uint64_t base);
uint64_t sandbox_extension_consume(uint64_t base);
uint64_t sandbox_extension_release(uint64_t base);
uint64_t container_query_set_identifiers(uint64_t base);
uint64_t container_query_get_last_error(uint64_t base);
uint64_t container_query_iterate_results_sync(uint64_t base);
uint64_t container_object_get_path(uint64_t base);
uint64_t container_object_get_identifier(uint64_t base);
uint64_t container_object_copy(uint64_t base);
uint64_t container_object_free(uint64_t base);
uint64_t container_error_get_posix_errno(uint64_t base);
uint64_t container_error_get_message(uint64_t base);
#endif