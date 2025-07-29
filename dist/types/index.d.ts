import { z } from 'zod';
export declare const OAuthTokenSchema: z.ZodObject<{
    access_token: z.ZodString;
    token_type: z.ZodString;
    expire_in: z.ZodNumber;
    scope: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    access_token: string;
    token_type: string;
    expire_in: number;
    scope?: string | undefined;
}, {
    access_token: string;
    token_type: string;
    expire_in: number;
    scope?: string | undefined;
}>;
export type OAuthToken = z.infer<typeof OAuthTokenSchema>;
export declare const AlarmSchema: z.ZodObject<{
    uuid: z.ZodString;
    needs_enrichment: z.ZodBoolean;
    packet_data: z.ZodArray<z.ZodString, "many">;
    priority: z.ZodNumber;
    priority_label: z.ZodOptional<z.ZodString>;
    suppressed: z.ZodBoolean;
    status: z.ZodString;
    rule_intent: z.ZodOptional<z.ZodString>;
    rule_method: z.ZodOptional<z.ZodString>;
    rule_strategy: z.ZodOptional<z.ZodString>;
    rule_name: z.ZodOptional<z.ZodString>;
    rule_id: z.ZodOptional<z.ZodString>;
    alarm_events_count: z.ZodOptional<z.ZodNumber>;
    source_name: z.ZodOptional<z.ZodString>;
    destination_name: z.ZodOptional<z.ZodString>;
    source_username: z.ZodOptional<z.ZodString>;
    destination_username: z.ZodOptional<z.ZodString>;
    source_canonical: z.ZodOptional<z.ZodString>;
    destination_canonical: z.ZodOptional<z.ZodString>;
    timestamp_occured: z.ZodNumber;
    timestamp_received: z.ZodNumber;
    timestamp_arrived: z.ZodOptional<z.ZodNumber>;
    timestamp_to_storage: z.ZodOptional<z.ZodNumber>;
    event_type: z.ZodOptional<z.ZodString>;
    sensor_uuid: z.ZodOptional<z.ZodString>;
    alarm_sensor_sources: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    alarm_sources: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    alarm_destinations: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    alarm_response_codes: z.ZodOptional<z.ZodArray<z.ZodAny, "many">>;
    highlight_fields: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    mute: z.ZodOptional<z.ZodString>;
    packet_type: z.ZodOptional<z.ZodString>;
    transient: z.ZodOptional<z.ZodBoolean>;
    needs_internal_enrichment: z.ZodOptional<z.ZodBoolean>;
    x_att_tenant_subdomain: z.ZodOptional<z.ZodString>;
    x_att_tenantid: z.ZodOptional<z.ZodString>;
    events: z.ZodOptional<z.ZodArray<z.ZodObject<{
        _links: z.ZodObject<{
            self: z.ZodObject<{
                href: z.ZodString;
                templated: z.ZodOptional<z.ZodBoolean>;
            }, "strip", z.ZodTypeAny, {
                href: string;
                templated?: boolean | undefined;
            }, {
                href: string;
                templated?: boolean | undefined;
            }>;
        }, "strip", z.ZodTypeAny, {
            self: {
                href: string;
                templated?: boolean | undefined;
            };
        }, {
            self: {
                href: string;
                templated?: boolean | undefined;
            };
        }>;
        timeStamp: z.ZodNumber;
        message: z.ZodRecord<z.ZodString, z.ZodAny>;
    }, "strip", z.ZodTypeAny, {
        message: Record<string, any>;
        _links: {
            self: {
                href: string;
                templated?: boolean | undefined;
            };
        };
        timeStamp: number;
    }, {
        message: Record<string, any>;
        _links: {
            self: {
                href: string;
                templated?: boolean | undefined;
            };
        };
        timeStamp: number;
    }>, "many">>;
    _links: z.ZodObject<{
        self: z.ZodObject<{
            href: z.ZodString;
            templated: z.ZodOptional<z.ZodBoolean>;
        }, "strip", z.ZodTypeAny, {
            href: string;
            templated?: boolean | undefined;
        }, {
            href: string;
            templated?: boolean | undefined;
        }>;
    }, "strip", z.ZodTypeAny, {
        self: {
            href: string;
            templated?: boolean | undefined;
        };
    }, {
        self: {
            href: string;
            templated?: boolean | undefined;
        };
    }>;
}, "strip", z.ZodTypeAny, {
    status: string;
    uuid: string;
    needs_enrichment: boolean;
    packet_data: string[];
    priority: number;
    suppressed: boolean;
    timestamp_occured: number;
    timestamp_received: number;
    _links: {
        self: {
            href: string;
            templated?: boolean | undefined;
        };
    };
    priority_label?: string | undefined;
    rule_intent?: string | undefined;
    rule_method?: string | undefined;
    rule_strategy?: string | undefined;
    rule_name?: string | undefined;
    rule_id?: string | undefined;
    alarm_events_count?: number | undefined;
    source_name?: string | undefined;
    destination_name?: string | undefined;
    source_username?: string | undefined;
    destination_username?: string | undefined;
    source_canonical?: string | undefined;
    destination_canonical?: string | undefined;
    timestamp_arrived?: number | undefined;
    timestamp_to_storage?: number | undefined;
    event_type?: string | undefined;
    sensor_uuid?: string | undefined;
    alarm_sensor_sources?: string[] | undefined;
    alarm_sources?: string[] | undefined;
    alarm_destinations?: string[] | undefined;
    alarm_response_codes?: any[] | undefined;
    highlight_fields?: string[] | undefined;
    mute?: string | undefined;
    packet_type?: string | undefined;
    transient?: boolean | undefined;
    needs_internal_enrichment?: boolean | undefined;
    x_att_tenant_subdomain?: string | undefined;
    x_att_tenantid?: string | undefined;
    events?: {
        message: Record<string, any>;
        _links: {
            self: {
                href: string;
                templated?: boolean | undefined;
            };
        };
        timeStamp: number;
    }[] | undefined;
}, {
    status: string;
    uuid: string;
    needs_enrichment: boolean;
    packet_data: string[];
    priority: number;
    suppressed: boolean;
    timestamp_occured: number;
    timestamp_received: number;
    _links: {
        self: {
            href: string;
            templated?: boolean | undefined;
        };
    };
    priority_label?: string | undefined;
    rule_intent?: string | undefined;
    rule_method?: string | undefined;
    rule_strategy?: string | undefined;
    rule_name?: string | undefined;
    rule_id?: string | undefined;
    alarm_events_count?: number | undefined;
    source_name?: string | undefined;
    destination_name?: string | undefined;
    source_username?: string | undefined;
    destination_username?: string | undefined;
    source_canonical?: string | undefined;
    destination_canonical?: string | undefined;
    timestamp_arrived?: number | undefined;
    timestamp_to_storage?: number | undefined;
    event_type?: string | undefined;
    sensor_uuid?: string | undefined;
    alarm_sensor_sources?: string[] | undefined;
    alarm_sources?: string[] | undefined;
    alarm_destinations?: string[] | undefined;
    alarm_response_codes?: any[] | undefined;
    highlight_fields?: string[] | undefined;
    mute?: string | undefined;
    packet_type?: string | undefined;
    transient?: boolean | undefined;
    needs_internal_enrichment?: boolean | undefined;
    x_att_tenant_subdomain?: string | undefined;
    x_att_tenantid?: string | undefined;
    events?: {
        message: Record<string, any>;
        _links: {
            self: {
                href: string;
                templated?: boolean | undefined;
            };
        };
        timeStamp: number;
    }[] | undefined;
}>;
export declare const EventSchema: z.ZodObject<{
    uuid: z.ZodString;
    account_name: z.ZodOptional<z.ZodString>;
    plugin_device_type: z.ZodOptional<z.ZodString>;
    destination_canonical: z.ZodOptional<z.ZodString>;
    destination_name: z.ZodOptional<z.ZodString>;
    has_alarm: z.ZodOptional<z.ZodBoolean>;
    packet_type: z.ZodOptional<z.ZodString>;
    source_canonical: z.ZodOptional<z.ZodString>;
    event_name: z.ZodString;
    timestamp_occured: z.ZodUnion<[z.ZodString, z.ZodNumber]>;
    timestamp_received: z.ZodUnion<[z.ZodString, z.ZodNumber]>;
    timestamp_arrived: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodNumber]>>;
    timestamp_to_storage: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodNumber]>>;
    event_type: z.ZodOptional<z.ZodString>;
    app_name: z.ZodOptional<z.ZodString>;
    plugin: z.ZodOptional<z.ZodString>;
    plugin_version: z.ZodOptional<z.ZodString>;
    plugin_device: z.ZodOptional<z.ZodString>;
    plugin_rule: z.ZodOptional<z.ZodString>;
    suppressed: z.ZodUnion<[z.ZodString, z.ZodBoolean]>;
    needs_enrichment: z.ZodOptional<z.ZodBoolean>;
    needs_internal_enrichment: z.ZodOptional<z.ZodBoolean>;
    source_name: z.ZodOptional<z.ZodString>;
    source_username: z.ZodOptional<z.ZodString>;
    destination_username: z.ZodOptional<z.ZodString>;
    source_userid: z.ZodOptional<z.ZodString>;
    source_process: z.ZodOptional<z.ZodString>;
    source_process_commandline: z.ZodOptional<z.ZodString>;
    event_description: z.ZodOptional<z.ZodString>;
    access_control_outcome: z.ZodOptional<z.ZodString>;
    device_sender_address: z.ZodOptional<z.ZodString>;
    rep_device_address: z.ZodOptional<z.ZodString>;
    rep_device_fqdn: z.ZodOptional<z.ZodString>;
    rep_dev_canonical: z.ZodOptional<z.ZodString>;
    received_from: z.ZodOptional<z.ZodString>;
    syslog_source: z.ZodOptional<z.ZodString>;
    sensor_uuid: z.ZodOptional<z.ZodString>;
    log: z.ZodOptional<z.ZodString>;
    tag: z.ZodOptional<z.ZodString>;
    time_offset: z.ZodOptional<z.ZodString>;
    highlight_fields: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    used_hint: z.ZodOptional<z.ZodBoolean>;
    was_guessed: z.ZodOptional<z.ZodBoolean>;
    was_fuzzied: z.ZodOptional<z.ZodBoolean>;
    transient: z.ZodOptional<z.ZodBoolean>;
    x_att_tenant_subdomain: z.ZodOptional<z.ZodString>;
    x_att_tenantid: z.ZodOptional<z.ZodString>;
    _links: z.ZodOptional<z.ZodObject<{
        self: z.ZodObject<{
            href: z.ZodString;
            templated: z.ZodOptional<z.ZodBoolean>;
        }, "strip", z.ZodTypeAny, {
            href: string;
            templated?: boolean | undefined;
        }, {
            href: string;
            templated?: boolean | undefined;
        }>;
    }, "strip", z.ZodTypeAny, {
        self: {
            href: string;
            templated?: boolean | undefined;
        };
    }, {
        self: {
            href: string;
            templated?: boolean | undefined;
        };
    }>>;
}, "strip", z.ZodTypeAny, {
    uuid: string;
    suppressed: string | boolean;
    timestamp_occured: string | number;
    timestamp_received: string | number;
    event_name: string;
    needs_enrichment?: boolean | undefined;
    source_name?: string | undefined;
    destination_name?: string | undefined;
    source_username?: string | undefined;
    destination_username?: string | undefined;
    source_canonical?: string | undefined;
    destination_canonical?: string | undefined;
    timestamp_arrived?: string | number | undefined;
    timestamp_to_storage?: string | number | undefined;
    event_type?: string | undefined;
    sensor_uuid?: string | undefined;
    highlight_fields?: string[] | undefined;
    packet_type?: string | undefined;
    transient?: boolean | undefined;
    needs_internal_enrichment?: boolean | undefined;
    x_att_tenant_subdomain?: string | undefined;
    x_att_tenantid?: string | undefined;
    _links?: {
        self: {
            href: string;
            templated?: boolean | undefined;
        };
    } | undefined;
    account_name?: string | undefined;
    plugin_device_type?: string | undefined;
    has_alarm?: boolean | undefined;
    app_name?: string | undefined;
    plugin?: string | undefined;
    plugin_version?: string | undefined;
    plugin_device?: string | undefined;
    plugin_rule?: string | undefined;
    source_userid?: string | undefined;
    source_process?: string | undefined;
    source_process_commandline?: string | undefined;
    event_description?: string | undefined;
    access_control_outcome?: string | undefined;
    device_sender_address?: string | undefined;
    rep_device_address?: string | undefined;
    rep_device_fqdn?: string | undefined;
    rep_dev_canonical?: string | undefined;
    received_from?: string | undefined;
    syslog_source?: string | undefined;
    log?: string | undefined;
    tag?: string | undefined;
    time_offset?: string | undefined;
    used_hint?: boolean | undefined;
    was_guessed?: boolean | undefined;
    was_fuzzied?: boolean | undefined;
}, {
    uuid: string;
    suppressed: string | boolean;
    timestamp_occured: string | number;
    timestamp_received: string | number;
    event_name: string;
    needs_enrichment?: boolean | undefined;
    source_name?: string | undefined;
    destination_name?: string | undefined;
    source_username?: string | undefined;
    destination_username?: string | undefined;
    source_canonical?: string | undefined;
    destination_canonical?: string | undefined;
    timestamp_arrived?: string | number | undefined;
    timestamp_to_storage?: string | number | undefined;
    event_type?: string | undefined;
    sensor_uuid?: string | undefined;
    highlight_fields?: string[] | undefined;
    packet_type?: string | undefined;
    transient?: boolean | undefined;
    needs_internal_enrichment?: boolean | undefined;
    x_att_tenant_subdomain?: string | undefined;
    x_att_tenantid?: string | undefined;
    _links?: {
        self: {
            href: string;
            templated?: boolean | undefined;
        };
    } | undefined;
    account_name?: string | undefined;
    plugin_device_type?: string | undefined;
    has_alarm?: boolean | undefined;
    app_name?: string | undefined;
    plugin?: string | undefined;
    plugin_version?: string | undefined;
    plugin_device?: string | undefined;
    plugin_rule?: string | undefined;
    source_userid?: string | undefined;
    source_process?: string | undefined;
    source_process_commandline?: string | undefined;
    event_description?: string | undefined;
    access_control_outcome?: string | undefined;
    device_sender_address?: string | undefined;
    rep_device_address?: string | undefined;
    rep_device_fqdn?: string | undefined;
    rep_dev_canonical?: string | undefined;
    received_from?: string | undefined;
    syslog_source?: string | undefined;
    log?: string | undefined;
    tag?: string | undefined;
    time_offset?: string | undefined;
    used_hint?: boolean | undefined;
    was_guessed?: boolean | undefined;
    was_fuzzied?: boolean | undefined;
}>;
export declare const PagedResponseSchema: z.ZodObject<{
    _links: z.ZodObject<{
        first: z.ZodOptional<z.ZodObject<{
            href: z.ZodString;
            templated: z.ZodOptional<z.ZodBoolean>;
        }, "strip", z.ZodTypeAny, {
            href: string;
            templated?: boolean | undefined;
        }, {
            href: string;
            templated?: boolean | undefined;
        }>>;
        self: z.ZodObject<{
            href: z.ZodString;
            templated: z.ZodOptional<z.ZodBoolean>;
        }, "strip", z.ZodTypeAny, {
            href: string;
            templated?: boolean | undefined;
        }, {
            href: string;
            templated?: boolean | undefined;
        }>;
        next: z.ZodOptional<z.ZodObject<{
            href: z.ZodString;
            templated: z.ZodOptional<z.ZodBoolean>;
        }, "strip", z.ZodTypeAny, {
            href: string;
            templated?: boolean | undefined;
        }, {
            href: string;
            templated?: boolean | undefined;
        }>>;
        last: z.ZodOptional<z.ZodObject<{
            href: z.ZodString;
            templated: z.ZodOptional<z.ZodBoolean>;
        }, "strip", z.ZodTypeAny, {
            href: string;
            templated?: boolean | undefined;
        }, {
            href: string;
            templated?: boolean | undefined;
        }>>;
    }, "strip", z.ZodTypeAny, {
        self: {
            href: string;
            templated?: boolean | undefined;
        };
        first?: {
            href: string;
            templated?: boolean | undefined;
        } | undefined;
        next?: {
            href: string;
            templated?: boolean | undefined;
        } | undefined;
        last?: {
            href: string;
            templated?: boolean | undefined;
        } | undefined;
    }, {
        self: {
            href: string;
            templated?: boolean | undefined;
        };
        first?: {
            href: string;
            templated?: boolean | undefined;
        } | undefined;
        next?: {
            href: string;
            templated?: boolean | undefined;
        } | undefined;
        last?: {
            href: string;
            templated?: boolean | undefined;
        } | undefined;
    }>;
    page: z.ZodObject<{
        size: z.ZodNumber;
        totalElements: z.ZodNumber;
        totalPages: z.ZodNumber;
        number: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        number: number;
        size: number;
        totalElements: number;
        totalPages: number;
    }, {
        number: number;
        size: number;
        totalElements: number;
        totalPages: number;
    }>;
}, "strip", z.ZodTypeAny, {
    _links: {
        self: {
            href: string;
            templated?: boolean | undefined;
        };
        first?: {
            href: string;
            templated?: boolean | undefined;
        } | undefined;
        next?: {
            href: string;
            templated?: boolean | undefined;
        } | undefined;
        last?: {
            href: string;
            templated?: boolean | undefined;
        } | undefined;
    };
    page: {
        number: number;
        size: number;
        totalElements: number;
        totalPages: number;
    };
}, {
    _links: {
        self: {
            href: string;
            templated?: boolean | undefined;
        };
        first?: {
            href: string;
            templated?: boolean | undefined;
        } | undefined;
        next?: {
            href: string;
            templated?: boolean | undefined;
        } | undefined;
        last?: {
            href: string;
            templated?: boolean | undefined;
        } | undefined;
    };
    page: {
        number: number;
        size: number;
        totalElements: number;
        totalPages: number;
    };
}>;
export declare const AlarmsResponseSchema: z.ZodObject<{
    _embedded: z.ZodObject<{
        alarms: z.ZodArray<z.ZodObject<{
            uuid: z.ZodString;
            needs_enrichment: z.ZodBoolean;
            packet_data: z.ZodArray<z.ZodString, "many">;
            priority: z.ZodNumber;
            priority_label: z.ZodOptional<z.ZodString>;
            suppressed: z.ZodBoolean;
            status: z.ZodString;
            rule_intent: z.ZodOptional<z.ZodString>;
            rule_method: z.ZodOptional<z.ZodString>;
            rule_strategy: z.ZodOptional<z.ZodString>;
            rule_name: z.ZodOptional<z.ZodString>;
            rule_id: z.ZodOptional<z.ZodString>;
            alarm_events_count: z.ZodOptional<z.ZodNumber>;
            source_name: z.ZodOptional<z.ZodString>;
            destination_name: z.ZodOptional<z.ZodString>;
            source_username: z.ZodOptional<z.ZodString>;
            destination_username: z.ZodOptional<z.ZodString>;
            source_canonical: z.ZodOptional<z.ZodString>;
            destination_canonical: z.ZodOptional<z.ZodString>;
            timestamp_occured: z.ZodNumber;
            timestamp_received: z.ZodNumber;
            timestamp_arrived: z.ZodOptional<z.ZodNumber>;
            timestamp_to_storage: z.ZodOptional<z.ZodNumber>;
            event_type: z.ZodOptional<z.ZodString>;
            sensor_uuid: z.ZodOptional<z.ZodString>;
            alarm_sensor_sources: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
            alarm_sources: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
            alarm_destinations: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
            alarm_response_codes: z.ZodOptional<z.ZodArray<z.ZodAny, "many">>;
            highlight_fields: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
            mute: z.ZodOptional<z.ZodString>;
            packet_type: z.ZodOptional<z.ZodString>;
            transient: z.ZodOptional<z.ZodBoolean>;
            needs_internal_enrichment: z.ZodOptional<z.ZodBoolean>;
            x_att_tenant_subdomain: z.ZodOptional<z.ZodString>;
            x_att_tenantid: z.ZodOptional<z.ZodString>;
            events: z.ZodOptional<z.ZodArray<z.ZodObject<{
                _links: z.ZodObject<{
                    self: z.ZodObject<{
                        href: z.ZodString;
                        templated: z.ZodOptional<z.ZodBoolean>;
                    }, "strip", z.ZodTypeAny, {
                        href: string;
                        templated?: boolean | undefined;
                    }, {
                        href: string;
                        templated?: boolean | undefined;
                    }>;
                }, "strip", z.ZodTypeAny, {
                    self: {
                        href: string;
                        templated?: boolean | undefined;
                    };
                }, {
                    self: {
                        href: string;
                        templated?: boolean | undefined;
                    };
                }>;
                timeStamp: z.ZodNumber;
                message: z.ZodRecord<z.ZodString, z.ZodAny>;
            }, "strip", z.ZodTypeAny, {
                message: Record<string, any>;
                _links: {
                    self: {
                        href: string;
                        templated?: boolean | undefined;
                    };
                };
                timeStamp: number;
            }, {
                message: Record<string, any>;
                _links: {
                    self: {
                        href: string;
                        templated?: boolean | undefined;
                    };
                };
                timeStamp: number;
            }>, "many">>;
            _links: z.ZodObject<{
                self: z.ZodObject<{
                    href: z.ZodString;
                    templated: z.ZodOptional<z.ZodBoolean>;
                }, "strip", z.ZodTypeAny, {
                    href: string;
                    templated?: boolean | undefined;
                }, {
                    href: string;
                    templated?: boolean | undefined;
                }>;
            }, "strip", z.ZodTypeAny, {
                self: {
                    href: string;
                    templated?: boolean | undefined;
                };
            }, {
                self: {
                    href: string;
                    templated?: boolean | undefined;
                };
            }>;
        }, "strip", z.ZodTypeAny, {
            status: string;
            uuid: string;
            needs_enrichment: boolean;
            packet_data: string[];
            priority: number;
            suppressed: boolean;
            timestamp_occured: number;
            timestamp_received: number;
            _links: {
                self: {
                    href: string;
                    templated?: boolean | undefined;
                };
            };
            priority_label?: string | undefined;
            rule_intent?: string | undefined;
            rule_method?: string | undefined;
            rule_strategy?: string | undefined;
            rule_name?: string | undefined;
            rule_id?: string | undefined;
            alarm_events_count?: number | undefined;
            source_name?: string | undefined;
            destination_name?: string | undefined;
            source_username?: string | undefined;
            destination_username?: string | undefined;
            source_canonical?: string | undefined;
            destination_canonical?: string | undefined;
            timestamp_arrived?: number | undefined;
            timestamp_to_storage?: number | undefined;
            event_type?: string | undefined;
            sensor_uuid?: string | undefined;
            alarm_sensor_sources?: string[] | undefined;
            alarm_sources?: string[] | undefined;
            alarm_destinations?: string[] | undefined;
            alarm_response_codes?: any[] | undefined;
            highlight_fields?: string[] | undefined;
            mute?: string | undefined;
            packet_type?: string | undefined;
            transient?: boolean | undefined;
            needs_internal_enrichment?: boolean | undefined;
            x_att_tenant_subdomain?: string | undefined;
            x_att_tenantid?: string | undefined;
            events?: {
                message: Record<string, any>;
                _links: {
                    self: {
                        href: string;
                        templated?: boolean | undefined;
                    };
                };
                timeStamp: number;
            }[] | undefined;
        }, {
            status: string;
            uuid: string;
            needs_enrichment: boolean;
            packet_data: string[];
            priority: number;
            suppressed: boolean;
            timestamp_occured: number;
            timestamp_received: number;
            _links: {
                self: {
                    href: string;
                    templated?: boolean | undefined;
                };
            };
            priority_label?: string | undefined;
            rule_intent?: string | undefined;
            rule_method?: string | undefined;
            rule_strategy?: string | undefined;
            rule_name?: string | undefined;
            rule_id?: string | undefined;
            alarm_events_count?: number | undefined;
            source_name?: string | undefined;
            destination_name?: string | undefined;
            source_username?: string | undefined;
            destination_username?: string | undefined;
            source_canonical?: string | undefined;
            destination_canonical?: string | undefined;
            timestamp_arrived?: number | undefined;
            timestamp_to_storage?: number | undefined;
            event_type?: string | undefined;
            sensor_uuid?: string | undefined;
            alarm_sensor_sources?: string[] | undefined;
            alarm_sources?: string[] | undefined;
            alarm_destinations?: string[] | undefined;
            alarm_response_codes?: any[] | undefined;
            highlight_fields?: string[] | undefined;
            mute?: string | undefined;
            packet_type?: string | undefined;
            transient?: boolean | undefined;
            needs_internal_enrichment?: boolean | undefined;
            x_att_tenant_subdomain?: string | undefined;
            x_att_tenantid?: string | undefined;
            events?: {
                message: Record<string, any>;
                _links: {
                    self: {
                        href: string;
                        templated?: boolean | undefined;
                    };
                };
                timeStamp: number;
            }[] | undefined;
        }>, "many">;
    }, "strip", z.ZodTypeAny, {
        alarms: {
            status: string;
            uuid: string;
            needs_enrichment: boolean;
            packet_data: string[];
            priority: number;
            suppressed: boolean;
            timestamp_occured: number;
            timestamp_received: number;
            _links: {
                self: {
                    href: string;
                    templated?: boolean | undefined;
                };
            };
            priority_label?: string | undefined;
            rule_intent?: string | undefined;
            rule_method?: string | undefined;
            rule_strategy?: string | undefined;
            rule_name?: string | undefined;
            rule_id?: string | undefined;
            alarm_events_count?: number | undefined;
            source_name?: string | undefined;
            destination_name?: string | undefined;
            source_username?: string | undefined;
            destination_username?: string | undefined;
            source_canonical?: string | undefined;
            destination_canonical?: string | undefined;
            timestamp_arrived?: number | undefined;
            timestamp_to_storage?: number | undefined;
            event_type?: string | undefined;
            sensor_uuid?: string | undefined;
            alarm_sensor_sources?: string[] | undefined;
            alarm_sources?: string[] | undefined;
            alarm_destinations?: string[] | undefined;
            alarm_response_codes?: any[] | undefined;
            highlight_fields?: string[] | undefined;
            mute?: string | undefined;
            packet_type?: string | undefined;
            transient?: boolean | undefined;
            needs_internal_enrichment?: boolean | undefined;
            x_att_tenant_subdomain?: string | undefined;
            x_att_tenantid?: string | undefined;
            events?: {
                message: Record<string, any>;
                _links: {
                    self: {
                        href: string;
                        templated?: boolean | undefined;
                    };
                };
                timeStamp: number;
            }[] | undefined;
        }[];
    }, {
        alarms: {
            status: string;
            uuid: string;
            needs_enrichment: boolean;
            packet_data: string[];
            priority: number;
            suppressed: boolean;
            timestamp_occured: number;
            timestamp_received: number;
            _links: {
                self: {
                    href: string;
                    templated?: boolean | undefined;
                };
            };
            priority_label?: string | undefined;
            rule_intent?: string | undefined;
            rule_method?: string | undefined;
            rule_strategy?: string | undefined;
            rule_name?: string | undefined;
            rule_id?: string | undefined;
            alarm_events_count?: number | undefined;
            source_name?: string | undefined;
            destination_name?: string | undefined;
            source_username?: string | undefined;
            destination_username?: string | undefined;
            source_canonical?: string | undefined;
            destination_canonical?: string | undefined;
            timestamp_arrived?: number | undefined;
            timestamp_to_storage?: number | undefined;
            event_type?: string | undefined;
            sensor_uuid?: string | undefined;
            alarm_sensor_sources?: string[] | undefined;
            alarm_sources?: string[] | undefined;
            alarm_destinations?: string[] | undefined;
            alarm_response_codes?: any[] | undefined;
            highlight_fields?: string[] | undefined;
            mute?: string | undefined;
            packet_type?: string | undefined;
            transient?: boolean | undefined;
            needs_internal_enrichment?: boolean | undefined;
            x_att_tenant_subdomain?: string | undefined;
            x_att_tenantid?: string | undefined;
            events?: {
                message: Record<string, any>;
                _links: {
                    self: {
                        href: string;
                        templated?: boolean | undefined;
                    };
                };
                timeStamp: number;
            }[] | undefined;
        }[];
    }>;
    _links: z.ZodObject<{
        first: z.ZodOptional<z.ZodObject<{
            href: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            href: string;
        }, {
            href: string;
        }>>;
        self: z.ZodObject<{
            href: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            href: string;
        }, {
            href: string;
        }>;
        next: z.ZodOptional<z.ZodObject<{
            href: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            href: string;
        }, {
            href: string;
        }>>;
        last: z.ZodOptional<z.ZodObject<{
            href: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            href: string;
        }, {
            href: string;
        }>>;
    }, "strip", z.ZodTypeAny, {
        self: {
            href: string;
        };
        first?: {
            href: string;
        } | undefined;
        next?: {
            href: string;
        } | undefined;
        last?: {
            href: string;
        } | undefined;
    }, {
        self: {
            href: string;
        };
        first?: {
            href: string;
        } | undefined;
        next?: {
            href: string;
        } | undefined;
        last?: {
            href: string;
        } | undefined;
    }>;
    page: z.ZodObject<{
        size: z.ZodNumber;
        totalElements: z.ZodNumber;
        totalPages: z.ZodNumber;
        number: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        number: number;
        size: number;
        totalElements: number;
        totalPages: number;
    }, {
        number: number;
        size: number;
        totalElements: number;
        totalPages: number;
    }>;
}, "strip", z.ZodTypeAny, {
    _links: {
        self: {
            href: string;
        };
        first?: {
            href: string;
        } | undefined;
        next?: {
            href: string;
        } | undefined;
        last?: {
            href: string;
        } | undefined;
    };
    page: {
        number: number;
        size: number;
        totalElements: number;
        totalPages: number;
    };
    _embedded: {
        alarms: {
            status: string;
            uuid: string;
            needs_enrichment: boolean;
            packet_data: string[];
            priority: number;
            suppressed: boolean;
            timestamp_occured: number;
            timestamp_received: number;
            _links: {
                self: {
                    href: string;
                    templated?: boolean | undefined;
                };
            };
            priority_label?: string | undefined;
            rule_intent?: string | undefined;
            rule_method?: string | undefined;
            rule_strategy?: string | undefined;
            rule_name?: string | undefined;
            rule_id?: string | undefined;
            alarm_events_count?: number | undefined;
            source_name?: string | undefined;
            destination_name?: string | undefined;
            source_username?: string | undefined;
            destination_username?: string | undefined;
            source_canonical?: string | undefined;
            destination_canonical?: string | undefined;
            timestamp_arrived?: number | undefined;
            timestamp_to_storage?: number | undefined;
            event_type?: string | undefined;
            sensor_uuid?: string | undefined;
            alarm_sensor_sources?: string[] | undefined;
            alarm_sources?: string[] | undefined;
            alarm_destinations?: string[] | undefined;
            alarm_response_codes?: any[] | undefined;
            highlight_fields?: string[] | undefined;
            mute?: string | undefined;
            packet_type?: string | undefined;
            transient?: boolean | undefined;
            needs_internal_enrichment?: boolean | undefined;
            x_att_tenant_subdomain?: string | undefined;
            x_att_tenantid?: string | undefined;
            events?: {
                message: Record<string, any>;
                _links: {
                    self: {
                        href: string;
                        templated?: boolean | undefined;
                    };
                };
                timeStamp: number;
            }[] | undefined;
        }[];
    };
}, {
    _links: {
        self: {
            href: string;
        };
        first?: {
            href: string;
        } | undefined;
        next?: {
            href: string;
        } | undefined;
        last?: {
            href: string;
        } | undefined;
    };
    page: {
        number: number;
        size: number;
        totalElements: number;
        totalPages: number;
    };
    _embedded: {
        alarms: {
            status: string;
            uuid: string;
            needs_enrichment: boolean;
            packet_data: string[];
            priority: number;
            suppressed: boolean;
            timestamp_occured: number;
            timestamp_received: number;
            _links: {
                self: {
                    href: string;
                    templated?: boolean | undefined;
                };
            };
            priority_label?: string | undefined;
            rule_intent?: string | undefined;
            rule_method?: string | undefined;
            rule_strategy?: string | undefined;
            rule_name?: string | undefined;
            rule_id?: string | undefined;
            alarm_events_count?: number | undefined;
            source_name?: string | undefined;
            destination_name?: string | undefined;
            source_username?: string | undefined;
            destination_username?: string | undefined;
            source_canonical?: string | undefined;
            destination_canonical?: string | undefined;
            timestamp_arrived?: number | undefined;
            timestamp_to_storage?: number | undefined;
            event_type?: string | undefined;
            sensor_uuid?: string | undefined;
            alarm_sensor_sources?: string[] | undefined;
            alarm_sources?: string[] | undefined;
            alarm_destinations?: string[] | undefined;
            alarm_response_codes?: any[] | undefined;
            highlight_fields?: string[] | undefined;
            mute?: string | undefined;
            packet_type?: string | undefined;
            transient?: boolean | undefined;
            needs_internal_enrichment?: boolean | undefined;
            x_att_tenant_subdomain?: string | undefined;
            x_att_tenantid?: string | undefined;
            events?: {
                message: Record<string, any>;
                _links: {
                    self: {
                        href: string;
                        templated?: boolean | undefined;
                    };
                };
                timeStamp: number;
            }[] | undefined;
        }[];
    };
}>;
export declare const EventsResponseSchema: z.ZodObject<{
    _embedded: z.ZodOptional<z.ZodObject<{
        events: z.ZodArray<z.ZodObject<{
            uuid: z.ZodString;
            account_name: z.ZodOptional<z.ZodString>;
            plugin_device_type: z.ZodOptional<z.ZodString>;
            destination_canonical: z.ZodOptional<z.ZodString>;
            destination_name: z.ZodOptional<z.ZodString>;
            has_alarm: z.ZodOptional<z.ZodBoolean>;
            packet_type: z.ZodOptional<z.ZodString>;
            source_canonical: z.ZodOptional<z.ZodString>;
            event_name: z.ZodString;
            timestamp_occured: z.ZodUnion<[z.ZodString, z.ZodNumber]>;
            timestamp_received: z.ZodUnion<[z.ZodString, z.ZodNumber]>;
            timestamp_arrived: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodNumber]>>;
            timestamp_to_storage: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodNumber]>>;
            event_type: z.ZodOptional<z.ZodString>;
            app_name: z.ZodOptional<z.ZodString>;
            plugin: z.ZodOptional<z.ZodString>;
            plugin_version: z.ZodOptional<z.ZodString>;
            plugin_device: z.ZodOptional<z.ZodString>;
            plugin_rule: z.ZodOptional<z.ZodString>;
            suppressed: z.ZodUnion<[z.ZodString, z.ZodBoolean]>;
            needs_enrichment: z.ZodOptional<z.ZodBoolean>;
            needs_internal_enrichment: z.ZodOptional<z.ZodBoolean>;
            source_name: z.ZodOptional<z.ZodString>;
            source_username: z.ZodOptional<z.ZodString>;
            destination_username: z.ZodOptional<z.ZodString>;
            source_userid: z.ZodOptional<z.ZodString>;
            source_process: z.ZodOptional<z.ZodString>;
            source_process_commandline: z.ZodOptional<z.ZodString>;
            event_description: z.ZodOptional<z.ZodString>;
            access_control_outcome: z.ZodOptional<z.ZodString>;
            device_sender_address: z.ZodOptional<z.ZodString>;
            rep_device_address: z.ZodOptional<z.ZodString>;
            rep_device_fqdn: z.ZodOptional<z.ZodString>;
            rep_dev_canonical: z.ZodOptional<z.ZodString>;
            received_from: z.ZodOptional<z.ZodString>;
            syslog_source: z.ZodOptional<z.ZodString>;
            sensor_uuid: z.ZodOptional<z.ZodString>;
            log: z.ZodOptional<z.ZodString>;
            tag: z.ZodOptional<z.ZodString>;
            time_offset: z.ZodOptional<z.ZodString>;
            highlight_fields: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
            used_hint: z.ZodOptional<z.ZodBoolean>;
            was_guessed: z.ZodOptional<z.ZodBoolean>;
            was_fuzzied: z.ZodOptional<z.ZodBoolean>;
            transient: z.ZodOptional<z.ZodBoolean>;
            x_att_tenant_subdomain: z.ZodOptional<z.ZodString>;
            x_att_tenantid: z.ZodOptional<z.ZodString>;
            _links: z.ZodOptional<z.ZodObject<{
                self: z.ZodObject<{
                    href: z.ZodString;
                    templated: z.ZodOptional<z.ZodBoolean>;
                }, "strip", z.ZodTypeAny, {
                    href: string;
                    templated?: boolean | undefined;
                }, {
                    href: string;
                    templated?: boolean | undefined;
                }>;
            }, "strip", z.ZodTypeAny, {
                self: {
                    href: string;
                    templated?: boolean | undefined;
                };
            }, {
                self: {
                    href: string;
                    templated?: boolean | undefined;
                };
            }>>;
        }, "strip", z.ZodTypeAny, {
            uuid: string;
            suppressed: string | boolean;
            timestamp_occured: string | number;
            timestamp_received: string | number;
            event_name: string;
            needs_enrichment?: boolean | undefined;
            source_name?: string | undefined;
            destination_name?: string | undefined;
            source_username?: string | undefined;
            destination_username?: string | undefined;
            source_canonical?: string | undefined;
            destination_canonical?: string | undefined;
            timestamp_arrived?: string | number | undefined;
            timestamp_to_storage?: string | number | undefined;
            event_type?: string | undefined;
            sensor_uuid?: string | undefined;
            highlight_fields?: string[] | undefined;
            packet_type?: string | undefined;
            transient?: boolean | undefined;
            needs_internal_enrichment?: boolean | undefined;
            x_att_tenant_subdomain?: string | undefined;
            x_att_tenantid?: string | undefined;
            _links?: {
                self: {
                    href: string;
                    templated?: boolean | undefined;
                };
            } | undefined;
            account_name?: string | undefined;
            plugin_device_type?: string | undefined;
            has_alarm?: boolean | undefined;
            app_name?: string | undefined;
            plugin?: string | undefined;
            plugin_version?: string | undefined;
            plugin_device?: string | undefined;
            plugin_rule?: string | undefined;
            source_userid?: string | undefined;
            source_process?: string | undefined;
            source_process_commandline?: string | undefined;
            event_description?: string | undefined;
            access_control_outcome?: string | undefined;
            device_sender_address?: string | undefined;
            rep_device_address?: string | undefined;
            rep_device_fqdn?: string | undefined;
            rep_dev_canonical?: string | undefined;
            received_from?: string | undefined;
            syslog_source?: string | undefined;
            log?: string | undefined;
            tag?: string | undefined;
            time_offset?: string | undefined;
            used_hint?: boolean | undefined;
            was_guessed?: boolean | undefined;
            was_fuzzied?: boolean | undefined;
        }, {
            uuid: string;
            suppressed: string | boolean;
            timestamp_occured: string | number;
            timestamp_received: string | number;
            event_name: string;
            needs_enrichment?: boolean | undefined;
            source_name?: string | undefined;
            destination_name?: string | undefined;
            source_username?: string | undefined;
            destination_username?: string | undefined;
            source_canonical?: string | undefined;
            destination_canonical?: string | undefined;
            timestamp_arrived?: string | number | undefined;
            timestamp_to_storage?: string | number | undefined;
            event_type?: string | undefined;
            sensor_uuid?: string | undefined;
            highlight_fields?: string[] | undefined;
            packet_type?: string | undefined;
            transient?: boolean | undefined;
            needs_internal_enrichment?: boolean | undefined;
            x_att_tenant_subdomain?: string | undefined;
            x_att_tenantid?: string | undefined;
            _links?: {
                self: {
                    href: string;
                    templated?: boolean | undefined;
                };
            } | undefined;
            account_name?: string | undefined;
            plugin_device_type?: string | undefined;
            has_alarm?: boolean | undefined;
            app_name?: string | undefined;
            plugin?: string | undefined;
            plugin_version?: string | undefined;
            plugin_device?: string | undefined;
            plugin_rule?: string | undefined;
            source_userid?: string | undefined;
            source_process?: string | undefined;
            source_process_commandline?: string | undefined;
            event_description?: string | undefined;
            access_control_outcome?: string | undefined;
            device_sender_address?: string | undefined;
            rep_device_address?: string | undefined;
            rep_device_fqdn?: string | undefined;
            rep_dev_canonical?: string | undefined;
            received_from?: string | undefined;
            syslog_source?: string | undefined;
            log?: string | undefined;
            tag?: string | undefined;
            time_offset?: string | undefined;
            used_hint?: boolean | undefined;
            was_guessed?: boolean | undefined;
            was_fuzzied?: boolean | undefined;
        }>, "many">;
    }, "strip", z.ZodTypeAny, {
        events: {
            uuid: string;
            suppressed: string | boolean;
            timestamp_occured: string | number;
            timestamp_received: string | number;
            event_name: string;
            needs_enrichment?: boolean | undefined;
            source_name?: string | undefined;
            destination_name?: string | undefined;
            source_username?: string | undefined;
            destination_username?: string | undefined;
            source_canonical?: string | undefined;
            destination_canonical?: string | undefined;
            timestamp_arrived?: string | number | undefined;
            timestamp_to_storage?: string | number | undefined;
            event_type?: string | undefined;
            sensor_uuid?: string | undefined;
            highlight_fields?: string[] | undefined;
            packet_type?: string | undefined;
            transient?: boolean | undefined;
            needs_internal_enrichment?: boolean | undefined;
            x_att_tenant_subdomain?: string | undefined;
            x_att_tenantid?: string | undefined;
            _links?: {
                self: {
                    href: string;
                    templated?: boolean | undefined;
                };
            } | undefined;
            account_name?: string | undefined;
            plugin_device_type?: string | undefined;
            has_alarm?: boolean | undefined;
            app_name?: string | undefined;
            plugin?: string | undefined;
            plugin_version?: string | undefined;
            plugin_device?: string | undefined;
            plugin_rule?: string | undefined;
            source_userid?: string | undefined;
            source_process?: string | undefined;
            source_process_commandline?: string | undefined;
            event_description?: string | undefined;
            access_control_outcome?: string | undefined;
            device_sender_address?: string | undefined;
            rep_device_address?: string | undefined;
            rep_device_fqdn?: string | undefined;
            rep_dev_canonical?: string | undefined;
            received_from?: string | undefined;
            syslog_source?: string | undefined;
            log?: string | undefined;
            tag?: string | undefined;
            time_offset?: string | undefined;
            used_hint?: boolean | undefined;
            was_guessed?: boolean | undefined;
            was_fuzzied?: boolean | undefined;
        }[];
    }, {
        events: {
            uuid: string;
            suppressed: string | boolean;
            timestamp_occured: string | number;
            timestamp_received: string | number;
            event_name: string;
            needs_enrichment?: boolean | undefined;
            source_name?: string | undefined;
            destination_name?: string | undefined;
            source_username?: string | undefined;
            destination_username?: string | undefined;
            source_canonical?: string | undefined;
            destination_canonical?: string | undefined;
            timestamp_arrived?: string | number | undefined;
            timestamp_to_storage?: string | number | undefined;
            event_type?: string | undefined;
            sensor_uuid?: string | undefined;
            highlight_fields?: string[] | undefined;
            packet_type?: string | undefined;
            transient?: boolean | undefined;
            needs_internal_enrichment?: boolean | undefined;
            x_att_tenant_subdomain?: string | undefined;
            x_att_tenantid?: string | undefined;
            _links?: {
                self: {
                    href: string;
                    templated?: boolean | undefined;
                };
            } | undefined;
            account_name?: string | undefined;
            plugin_device_type?: string | undefined;
            has_alarm?: boolean | undefined;
            app_name?: string | undefined;
            plugin?: string | undefined;
            plugin_version?: string | undefined;
            plugin_device?: string | undefined;
            plugin_rule?: string | undefined;
            source_userid?: string | undefined;
            source_process?: string | undefined;
            source_process_commandline?: string | undefined;
            event_description?: string | undefined;
            access_control_outcome?: string | undefined;
            device_sender_address?: string | undefined;
            rep_device_address?: string | undefined;
            rep_device_fqdn?: string | undefined;
            rep_dev_canonical?: string | undefined;
            received_from?: string | undefined;
            syslog_source?: string | undefined;
            log?: string | undefined;
            tag?: string | undefined;
            time_offset?: string | undefined;
            used_hint?: boolean | undefined;
            was_guessed?: boolean | undefined;
            was_fuzzied?: boolean | undefined;
        }[];
    }>>;
    _links: z.ZodObject<{
        first: z.ZodOptional<z.ZodObject<{
            href: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            href: string;
        }, {
            href: string;
        }>>;
        self: z.ZodObject<{
            href: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            href: string;
        }, {
            href: string;
        }>;
        next: z.ZodOptional<z.ZodObject<{
            href: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            href: string;
        }, {
            href: string;
        }>>;
        last: z.ZodOptional<z.ZodObject<{
            href: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            href: string;
        }, {
            href: string;
        }>>;
    }, "strip", z.ZodTypeAny, {
        self: {
            href: string;
        };
        first?: {
            href: string;
        } | undefined;
        next?: {
            href: string;
        } | undefined;
        last?: {
            href: string;
        } | undefined;
    }, {
        self: {
            href: string;
        };
        first?: {
            href: string;
        } | undefined;
        next?: {
            href: string;
        } | undefined;
        last?: {
            href: string;
        } | undefined;
    }>;
    page: z.ZodObject<{
        size: z.ZodNumber;
        totalElements: z.ZodNumber;
        totalPages: z.ZodNumber;
        number: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        number: number;
        size: number;
        totalElements: number;
        totalPages: number;
    }, {
        number: number;
        size: number;
        totalElements: number;
        totalPages: number;
    }>;
}, "strip", z.ZodTypeAny, {
    _links: {
        self: {
            href: string;
        };
        first?: {
            href: string;
        } | undefined;
        next?: {
            href: string;
        } | undefined;
        last?: {
            href: string;
        } | undefined;
    };
    page: {
        number: number;
        size: number;
        totalElements: number;
        totalPages: number;
    };
    _embedded?: {
        events: {
            uuid: string;
            suppressed: string | boolean;
            timestamp_occured: string | number;
            timestamp_received: string | number;
            event_name: string;
            needs_enrichment?: boolean | undefined;
            source_name?: string | undefined;
            destination_name?: string | undefined;
            source_username?: string | undefined;
            destination_username?: string | undefined;
            source_canonical?: string | undefined;
            destination_canonical?: string | undefined;
            timestamp_arrived?: string | number | undefined;
            timestamp_to_storage?: string | number | undefined;
            event_type?: string | undefined;
            sensor_uuid?: string | undefined;
            highlight_fields?: string[] | undefined;
            packet_type?: string | undefined;
            transient?: boolean | undefined;
            needs_internal_enrichment?: boolean | undefined;
            x_att_tenant_subdomain?: string | undefined;
            x_att_tenantid?: string | undefined;
            _links?: {
                self: {
                    href: string;
                    templated?: boolean | undefined;
                };
            } | undefined;
            account_name?: string | undefined;
            plugin_device_type?: string | undefined;
            has_alarm?: boolean | undefined;
            app_name?: string | undefined;
            plugin?: string | undefined;
            plugin_version?: string | undefined;
            plugin_device?: string | undefined;
            plugin_rule?: string | undefined;
            source_userid?: string | undefined;
            source_process?: string | undefined;
            source_process_commandline?: string | undefined;
            event_description?: string | undefined;
            access_control_outcome?: string | undefined;
            device_sender_address?: string | undefined;
            rep_device_address?: string | undefined;
            rep_device_fqdn?: string | undefined;
            rep_dev_canonical?: string | undefined;
            received_from?: string | undefined;
            syslog_source?: string | undefined;
            log?: string | undefined;
            tag?: string | undefined;
            time_offset?: string | undefined;
            used_hint?: boolean | undefined;
            was_guessed?: boolean | undefined;
            was_fuzzied?: boolean | undefined;
        }[];
    } | undefined;
}, {
    _links: {
        self: {
            href: string;
        };
        first?: {
            href: string;
        } | undefined;
        next?: {
            href: string;
        } | undefined;
        last?: {
            href: string;
        } | undefined;
    };
    page: {
        number: number;
        size: number;
        totalElements: number;
        totalPages: number;
    };
    _embedded?: {
        events: {
            uuid: string;
            suppressed: string | boolean;
            timestamp_occured: string | number;
            timestamp_received: string | number;
            event_name: string;
            needs_enrichment?: boolean | undefined;
            source_name?: string | undefined;
            destination_name?: string | undefined;
            source_username?: string | undefined;
            destination_username?: string | undefined;
            source_canonical?: string | undefined;
            destination_canonical?: string | undefined;
            timestamp_arrived?: string | number | undefined;
            timestamp_to_storage?: string | number | undefined;
            event_type?: string | undefined;
            sensor_uuid?: string | undefined;
            highlight_fields?: string[] | undefined;
            packet_type?: string | undefined;
            transient?: boolean | undefined;
            needs_internal_enrichment?: boolean | undefined;
            x_att_tenant_subdomain?: string | undefined;
            x_att_tenantid?: string | undefined;
            _links?: {
                self: {
                    href: string;
                    templated?: boolean | undefined;
                };
            } | undefined;
            account_name?: string | undefined;
            plugin_device_type?: string | undefined;
            has_alarm?: boolean | undefined;
            app_name?: string | undefined;
            plugin?: string | undefined;
            plugin_version?: string | undefined;
            plugin_device?: string | undefined;
            plugin_rule?: string | undefined;
            source_userid?: string | undefined;
            source_process?: string | undefined;
            source_process_commandline?: string | undefined;
            event_description?: string | undefined;
            access_control_outcome?: string | undefined;
            device_sender_address?: string | undefined;
            rep_device_address?: string | undefined;
            rep_device_fqdn?: string | undefined;
            rep_dev_canonical?: string | undefined;
            received_from?: string | undefined;
            syslog_source?: string | undefined;
            log?: string | undefined;
            tag?: string | undefined;
            time_offset?: string | undefined;
            used_hint?: boolean | undefined;
            was_guessed?: boolean | undefined;
            was_fuzzied?: boolean | undefined;
        }[];
    } | undefined;
}>;
export declare const PulseSchema: z.ZodObject<{
    id: z.ZodString;
    name: z.ZodString;
    description: z.ZodString;
    author_name: z.ZodString;
    created: z.ZodString;
    modified: z.ZodString;
    tags: z.ZodArray<z.ZodString, "many">;
    references: z.ZodArray<z.ZodString, "many">;
    public: z.ZodBoolean;
    adversary: z.ZodOptional<z.ZodString>;
    targeted_countries: z.ZodArray<z.ZodString, "many">;
    malware_families: z.ZodArray<z.ZodString, "many">;
    attack_ids: z.ZodArray<z.ZodString, "many">;
    industries: z.ZodArray<z.ZodString, "many">;
    indicators: z.ZodArray<z.ZodObject<{
        id: z.ZodNumber;
        indicator: z.ZodString;
        type: z.ZodString;
        created: z.ZodString;
        content: z.ZodOptional<z.ZodString>;
        title: z.ZodOptional<z.ZodString>;
        description: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        type: string;
        id: number;
        created: string;
        indicator: string;
        description?: string | undefined;
        content?: string | undefined;
        title?: string | undefined;
    }, {
        type: string;
        id: number;
        created: string;
        indicator: string;
        description?: string | undefined;
        content?: string | undefined;
        title?: string | undefined;
    }>, "many">;
}, "strip", z.ZodTypeAny, {
    id: string;
    name: string;
    description: string;
    author_name: string;
    created: string;
    modified: string;
    tags: string[];
    references: string[];
    public: boolean;
    targeted_countries: string[];
    malware_families: string[];
    attack_ids: string[];
    industries: string[];
    indicators: {
        type: string;
        id: number;
        created: string;
        indicator: string;
        description?: string | undefined;
        content?: string | undefined;
        title?: string | undefined;
    }[];
    adversary?: string | undefined;
}, {
    id: string;
    name: string;
    description: string;
    author_name: string;
    created: string;
    modified: string;
    tags: string[];
    references: string[];
    public: boolean;
    targeted_countries: string[];
    malware_families: string[];
    attack_ids: string[];
    industries: string[];
    indicators: {
        type: string;
        id: number;
        created: string;
        indicator: string;
        description?: string | undefined;
        content?: string | undefined;
        title?: string | undefined;
    }[];
    adversary?: string | undefined;
}>;
export declare const IndicatorSchema: z.ZodObject<{
    indicator: z.ZodString;
    type: z.ZodString;
    type_title: z.ZodString;
    base_indicator: z.ZodObject<{
        id: z.ZodNumber;
        indicator: z.ZodString;
        type: z.ZodString;
        created: z.ZodString;
        content: z.ZodOptional<z.ZodString>;
        access_type: z.ZodString;
        access_reason: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        type: string;
        id: number;
        created: string;
        indicator: string;
        access_type: string;
        access_reason: string;
        content?: string | undefined;
    }, {
        type: string;
        id: number;
        created: string;
        indicator: string;
        access_type: string;
        access_reason: string;
        content?: string | undefined;
    }>;
    pulse_info: z.ZodObject<{
        count: z.ZodNumber;
        pulses: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            name: z.ZodString;
            description: z.ZodString;
            created: z.ZodString;
            modified: z.ZodString;
            tags: z.ZodArray<z.ZodString, "many">;
        }, "strip", z.ZodTypeAny, {
            id: string;
            name: string;
            description: string;
            created: string;
            modified: string;
            tags: string[];
        }, {
            id: string;
            name: string;
            description: string;
            created: string;
            modified: string;
            tags: string[];
        }>, "many">;
    }, "strip", z.ZodTypeAny, {
        count: number;
        pulses: {
            id: string;
            name: string;
            description: string;
            created: string;
            modified: string;
            tags: string[];
        }[];
    }, {
        count: number;
        pulses: {
            id: string;
            name: string;
            description: string;
            created: string;
            modified: string;
            tags: string[];
        }[];
    }>;
    false_positive: z.ZodArray<z.ZodAny, "many">;
    validation: z.ZodArray<z.ZodAny, "many">;
    sections: z.ZodArray<z.ZodString, "many">;
}, "strip", z.ZodTypeAny, {
    validation: any[];
    type: string;
    indicator: string;
    type_title: string;
    base_indicator: {
        type: string;
        id: number;
        created: string;
        indicator: string;
        access_type: string;
        access_reason: string;
        content?: string | undefined;
    };
    pulse_info: {
        count: number;
        pulses: {
            id: string;
            name: string;
            description: string;
            created: string;
            modified: string;
            tags: string[];
        }[];
    };
    false_positive: any[];
    sections: string[];
}, {
    validation: any[];
    type: string;
    indicator: string;
    type_title: string;
    base_indicator: {
        type: string;
        id: number;
        created: string;
        indicator: string;
        access_type: string;
        access_reason: string;
        content?: string | undefined;
    };
    pulse_info: {
        count: number;
        pulses: {
            id: string;
            name: string;
            description: string;
            created: string;
            modified: string;
            tags: string[];
        }[];
    };
    false_positive: any[];
    sections: string[];
}>;
export declare const DomainInfoSchema: z.ZodObject<{
    indicator: z.ZodString;
    type: z.ZodString;
    type_title: z.ZodString;
    validation: z.ZodArray<z.ZodAny, "many">;
    base_indicator: z.ZodObject<{
        id: z.ZodNumber;
        indicator: z.ZodString;
        type: z.ZodString;
        created: z.ZodString;
        content: z.ZodOptional<z.ZodString>;
        access_type: z.ZodString;
        access_reason: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        type: string;
        id: number;
        created: string;
        indicator: string;
        access_type: string;
        access_reason: string;
        content?: string | undefined;
    }, {
        type: string;
        id: number;
        created: string;
        indicator: string;
        access_type: string;
        access_reason: string;
        content?: string | undefined;
    }>;
    pulse_info: z.ZodObject<{
        count: z.ZodNumber;
        pulses: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            name: z.ZodString;
            description: z.ZodString;
            created: z.ZodString;
            modified: z.ZodString;
            tags: z.ZodArray<z.ZodString, "many">;
        }, "strip", z.ZodTypeAny, {
            id: string;
            name: string;
            description: string;
            created: string;
            modified: string;
            tags: string[];
        }, {
            id: string;
            name: string;
            description: string;
            created: string;
            modified: string;
            tags: string[];
        }>, "many">;
    }, "strip", z.ZodTypeAny, {
        count: number;
        pulses: {
            id: string;
            name: string;
            description: string;
            created: string;
            modified: string;
            tags: string[];
        }[];
    }, {
        count: number;
        pulses: {
            id: string;
            name: string;
            description: string;
            created: string;
            modified: string;
            tags: string[];
        }[];
    }>;
    false_positive: z.ZodArray<z.ZodAny, "many">;
    whois: z.ZodOptional<z.ZodObject<{
        domain: z.ZodString;
        registrar: z.ZodOptional<z.ZodString>;
        creation_date: z.ZodOptional<z.ZodString>;
        expiration_date: z.ZodOptional<z.ZodString>;
        updated_date: z.ZodOptional<z.ZodString>;
        name_servers: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    }, "strip", z.ZodTypeAny, {
        domain: string;
        registrar?: string | undefined;
        creation_date?: string | undefined;
        expiration_date?: string | undefined;
        updated_date?: string | undefined;
        name_servers?: string[] | undefined;
    }, {
        domain: string;
        registrar?: string | undefined;
        creation_date?: string | undefined;
        expiration_date?: string | undefined;
        updated_date?: string | undefined;
        name_servers?: string[] | undefined;
    }>>;
    alexa: z.ZodOptional<z.ZodString>;
    sections: z.ZodArray<z.ZodString, "many">;
}, "strip", z.ZodTypeAny, {
    validation: any[];
    type: string;
    indicator: string;
    type_title: string;
    base_indicator: {
        type: string;
        id: number;
        created: string;
        indicator: string;
        access_type: string;
        access_reason: string;
        content?: string | undefined;
    };
    pulse_info: {
        count: number;
        pulses: {
            id: string;
            name: string;
            description: string;
            created: string;
            modified: string;
            tags: string[];
        }[];
    };
    false_positive: any[];
    sections: string[];
    whois?: {
        domain: string;
        registrar?: string | undefined;
        creation_date?: string | undefined;
        expiration_date?: string | undefined;
        updated_date?: string | undefined;
        name_servers?: string[] | undefined;
    } | undefined;
    alexa?: string | undefined;
}, {
    validation: any[];
    type: string;
    indicator: string;
    type_title: string;
    base_indicator: {
        type: string;
        id: number;
        created: string;
        indicator: string;
        access_type: string;
        access_reason: string;
        content?: string | undefined;
    };
    pulse_info: {
        count: number;
        pulses: {
            id: string;
            name: string;
            description: string;
            created: string;
            modified: string;
            tags: string[];
        }[];
    };
    false_positive: any[];
    sections: string[];
    whois?: {
        domain: string;
        registrar?: string | undefined;
        creation_date?: string | undefined;
        expiration_date?: string | undefined;
        updated_date?: string | undefined;
        name_servers?: string[] | undefined;
    } | undefined;
    alexa?: string | undefined;
}>;
export declare const IPInfoSchema: z.ZodObject<{
    indicator: z.ZodString;
    type: z.ZodString;
    type_title: z.ZodString;
    validation: z.ZodArray<z.ZodAny, "many">;
    base_indicator: z.ZodObject<{
        id: z.ZodNumber;
        indicator: z.ZodString;
        type: z.ZodString;
        created: z.ZodString;
        content: z.ZodOptional<z.ZodString>;
        access_type: z.ZodString;
        access_reason: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        type: string;
        id: number;
        created: string;
        indicator: string;
        access_type: string;
        access_reason: string;
        content?: string | undefined;
    }, {
        type: string;
        id: number;
        created: string;
        indicator: string;
        access_type: string;
        access_reason: string;
        content?: string | undefined;
    }>;
    pulse_info: z.ZodObject<{
        count: z.ZodNumber;
        pulses: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            name: z.ZodString;
            description: z.ZodString;
            created: z.ZodString;
            modified: z.ZodString;
            tags: z.ZodArray<z.ZodString, "many">;
        }, "strip", z.ZodTypeAny, {
            id: string;
            name: string;
            description: string;
            created: string;
            modified: string;
            tags: string[];
        }, {
            id: string;
            name: string;
            description: string;
            created: string;
            modified: string;
            tags: string[];
        }>, "many">;
    }, "strip", z.ZodTypeAny, {
        count: number;
        pulses: {
            id: string;
            name: string;
            description: string;
            created: string;
            modified: string;
            tags: string[];
        }[];
    }, {
        count: number;
        pulses: {
            id: string;
            name: string;
            description: string;
            created: string;
            modified: string;
            tags: string[];
        }[];
    }>;
    false_positive: z.ZodArray<z.ZodAny, "many">;
    reputation: z.ZodOptional<z.ZodObject<{
        threat_score: z.ZodNumber;
        threat_score_verbose: z.ZodString;
        first_seen: z.ZodOptional<z.ZodString>;
        last_seen: z.ZodOptional<z.ZodString>;
        counts: z.ZodOptional<z.ZodObject<{
            total: z.ZodNumber;
            malware: z.ZodNumber;
            scanning: z.ZodNumber;
            spamming: z.ZodNumber;
            phishing: z.ZodNumber;
            suspicious: z.ZodNumber;
        }, "strip", z.ZodTypeAny, {
            total: number;
            malware: number;
            scanning: number;
            spamming: number;
            phishing: number;
            suspicious: number;
        }, {
            total: number;
            malware: number;
            scanning: number;
            spamming: number;
            phishing: number;
            suspicious: number;
        }>>;
    }, "strip", z.ZodTypeAny, {
        threat_score: number;
        threat_score_verbose: string;
        first_seen?: string | undefined;
        last_seen?: string | undefined;
        counts?: {
            total: number;
            malware: number;
            scanning: number;
            spamming: number;
            phishing: number;
            suspicious: number;
        } | undefined;
    }, {
        threat_score: number;
        threat_score_verbose: string;
        first_seen?: string | undefined;
        last_seen?: string | undefined;
        counts?: {
            total: number;
            malware: number;
            scanning: number;
            spamming: number;
            phishing: number;
            suspicious: number;
        } | undefined;
    }>>;
    country_code: z.ZodOptional<z.ZodString>;
    country_name: z.ZodOptional<z.ZodString>;
    city: z.ZodOptional<z.ZodString>;
    region: z.ZodOptional<z.ZodString>;
    continent_code: z.ZodOptional<z.ZodString>;
    latitude: z.ZodOptional<z.ZodNumber>;
    longitude: z.ZodOptional<z.ZodNumber>;
    asn: z.ZodOptional<z.ZodString>;
    sections: z.ZodArray<z.ZodString, "many">;
}, "strip", z.ZodTypeAny, {
    validation: any[];
    type: string;
    indicator: string;
    type_title: string;
    base_indicator: {
        type: string;
        id: number;
        created: string;
        indicator: string;
        access_type: string;
        access_reason: string;
        content?: string | undefined;
    };
    pulse_info: {
        count: number;
        pulses: {
            id: string;
            name: string;
            description: string;
            created: string;
            modified: string;
            tags: string[];
        }[];
    };
    false_positive: any[];
    sections: string[];
    reputation?: {
        threat_score: number;
        threat_score_verbose: string;
        first_seen?: string | undefined;
        last_seen?: string | undefined;
        counts?: {
            total: number;
            malware: number;
            scanning: number;
            spamming: number;
            phishing: number;
            suspicious: number;
        } | undefined;
    } | undefined;
    country_code?: string | undefined;
    country_name?: string | undefined;
    city?: string | undefined;
    region?: string | undefined;
    continent_code?: string | undefined;
    latitude?: number | undefined;
    longitude?: number | undefined;
    asn?: string | undefined;
}, {
    validation: any[];
    type: string;
    indicator: string;
    type_title: string;
    base_indicator: {
        type: string;
        id: number;
        created: string;
        indicator: string;
        access_type: string;
        access_reason: string;
        content?: string | undefined;
    };
    pulse_info: {
        count: number;
        pulses: {
            id: string;
            name: string;
            description: string;
            created: string;
            modified: string;
            tags: string[];
        }[];
    };
    false_positive: any[];
    sections: string[];
    reputation?: {
        threat_score: number;
        threat_score_verbose: string;
        first_seen?: string | undefined;
        last_seen?: string | undefined;
        counts?: {
            total: number;
            malware: number;
            scanning: number;
            spamming: number;
            phishing: number;
            suspicious: number;
        } | undefined;
    } | undefined;
    country_code?: string | undefined;
    country_name?: string | undefined;
    city?: string | undefined;
    region?: string | undefined;
    continent_code?: string | undefined;
    latitude?: number | undefined;
    longitude?: number | undefined;
    asn?: string | undefined;
}>;
export type Alarm = z.infer<typeof AlarmSchema>;
export type Event = z.infer<typeof EventSchema>;
export type AlarmsResponse = z.infer<typeof AlarmsResponseSchema>;
export type EventsResponse = z.infer<typeof EventsResponseSchema>;
export type Pulse = z.infer<typeof PulseSchema>;
export type Indicator = z.infer<typeof IndicatorSchema>;
export type DomainInfo = z.infer<typeof DomainInfoSchema>;
export type IPInfo = z.infer<typeof IPInfoSchema>;
export declare const GetAlarmsArgsSchema: z.ZodObject<{
    account_name: z.ZodString;
    page: z.ZodDefault<z.ZodNumber>;
    size: z.ZodDefault<z.ZodNumber>;
    sort: z.ZodOptional<z.ZodString>;
    suppressed: z.ZodOptional<z.ZodBoolean>;
    priority: z.ZodOptional<z.ZodString>;
    status: z.ZodOptional<z.ZodString>;
    timestamp_occured_gte: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodNumber]>>;
    timestamp_occured_lte: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodNumber]>>;
}, "strip", z.ZodTypeAny, {
    account_name: string;
    page: number;
    size: number;
    sort?: string | undefined;
    status?: string | undefined;
    priority?: string | undefined;
    suppressed?: boolean | undefined;
    timestamp_occured_gte?: string | number | undefined;
    timestamp_occured_lte?: string | number | undefined;
}, {
    account_name: string;
    sort?: string | undefined;
    status?: string | undefined;
    priority?: string | undefined;
    suppressed?: boolean | undefined;
    page?: number | undefined;
    size?: number | undefined;
    timestamp_occured_gte?: string | number | undefined;
    timestamp_occured_lte?: string | number | undefined;
}>;
export declare const GetEventsArgsSchema: z.ZodObject<{
    account_name: z.ZodString;
    page: z.ZodDefault<z.ZodNumber>;
    size: z.ZodDefault<z.ZodNumber>;
    sort: z.ZodOptional<z.ZodString>;
    suppressed: z.ZodOptional<z.ZodBoolean>;
    plugin: z.ZodOptional<z.ZodString>;
    event_name: z.ZodOptional<z.ZodString>;
    source_name: z.ZodOptional<z.ZodString>;
    sensor_uuid: z.ZodOptional<z.ZodString>;
    source_username: z.ZodOptional<z.ZodString>;
    timestamp_occured_gte: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodNumber]>>;
    timestamp_occured_lte: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodNumber]>>;
}, "strip", z.ZodTypeAny, {
    account_name: string;
    page: number;
    size: number;
    sort?: string | undefined;
    suppressed?: boolean | undefined;
    source_name?: string | undefined;
    source_username?: string | undefined;
    sensor_uuid?: string | undefined;
    event_name?: string | undefined;
    plugin?: string | undefined;
    timestamp_occured_gte?: string | number | undefined;
    timestamp_occured_lte?: string | number | undefined;
}, {
    account_name: string;
    sort?: string | undefined;
    suppressed?: boolean | undefined;
    source_name?: string | undefined;
    source_username?: string | undefined;
    sensor_uuid?: string | undefined;
    event_name?: string | undefined;
    plugin?: string | undefined;
    page?: number | undefined;
    size?: number | undefined;
    timestamp_occured_gte?: string | number | undefined;
    timestamp_occured_lte?: string | number | undefined;
}>;
export declare const GetAlarmDetailsArgsSchema: z.ZodObject<{
    alarm_id: z.ZodString;
}, "strip", z.ZodTypeAny, {
    alarm_id: string;
}, {
    alarm_id: string;
}>;
export declare const GetEventDetailsArgsSchema: z.ZodObject<{
    event_id: z.ZodString;
}, "strip", z.ZodTypeAny, {
    event_id: string;
}, {
    event_id: string;
}>;
export declare const SearchPulsesArgsSchema: z.ZodObject<{
    query: z.ZodString;
    limit: z.ZodDefault<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    query: string;
    limit: number;
}, {
    query: string;
    limit?: number | undefined;
}>;
export declare const GetIndicatorArgsSchema: z.ZodObject<{
    indicator: z.ZodString;
    section: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    indicator: string;
    section?: string | undefined;
}, {
    indicator: string;
    section?: string | undefined;
}>;
export declare const GetPulseArgsSchema: z.ZodObject<{
    pulse_id: z.ZodString;
}, "strip", z.ZodTypeAny, {
    pulse_id: string;
}, {
    pulse_id: string;
}>;
export type GetAlarmsArgs = z.infer<typeof GetAlarmsArgsSchema>;
export type GetEventsArgs = z.infer<typeof GetEventsArgsSchema>;
export type GetAlarmDetailsArgs = z.infer<typeof GetAlarmDetailsArgsSchema>;
export type GetEventDetailsArgs = z.infer<typeof GetEventDetailsArgsSchema>;
export type SearchPulsesArgs = z.infer<typeof SearchPulsesArgsSchema>;
export type GetIndicatorArgs = z.infer<typeof GetIndicatorArgsSchema>;
export type GetPulseArgs = z.infer<typeof GetPulseArgsSchema>;
export declare const InvestigationSchema: z.ZodObject<{
    uuid: z.ZodString;
    name: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    status: z.ZodEnum<["open", "closed", "in_progress", "resolved"]>;
    priority: z.ZodEnum<["low", "medium", "high", "critical"]>;
    assignee: z.ZodOptional<z.ZodString>;
    created_by: z.ZodString;
    created_at: z.ZodString;
    updated_at: z.ZodString;
    closed_at: z.ZodOptional<z.ZodString>;
    tags: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    alarm_count: z.ZodDefault<z.ZodNumber>;
    event_count: z.ZodDefault<z.ZodNumber>;
    findings: z.ZodOptional<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        type: z.ZodString;
        description: z.ZodString;
        severity: z.ZodEnum<["low", "medium", "high", "critical"]>;
        created_at: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        type: string;
        id: string;
        description: string;
        created_at: string;
        severity: "low" | "medium" | "high" | "critical";
    }, {
        type: string;
        id: string;
        description: string;
        created_at: string;
        severity: "low" | "medium" | "high" | "critical";
    }>, "many">>;
    alarms: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    events: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    notes: z.ZodOptional<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        content: z.ZodString;
        author: z.ZodString;
        created_at: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        id: string;
        content: string;
        created_at: string;
        author: string;
    }, {
        id: string;
        content: string;
        created_at: string;
        author: string;
    }>, "many">>;
    _links: z.ZodOptional<z.ZodObject<{
        self: z.ZodObject<{
            href: z.ZodString;
            templated: z.ZodOptional<z.ZodBoolean>;
        }, "strip", z.ZodTypeAny, {
            href: string;
            templated?: boolean | undefined;
        }, {
            href: string;
            templated?: boolean | undefined;
        }>;
    }, "strip", z.ZodTypeAny, {
        self: {
            href: string;
            templated?: boolean | undefined;
        };
    }, {
        self: {
            href: string;
            templated?: boolean | undefined;
        };
    }>>;
}, "strip", z.ZodTypeAny, {
    status: "open" | "closed" | "in_progress" | "resolved";
    uuid: string;
    priority: "low" | "medium" | "high" | "critical";
    name: string;
    created_by: string;
    created_at: string;
    updated_at: string;
    alarm_count: number;
    event_count: number;
    _links?: {
        self: {
            href: string;
            templated?: boolean | undefined;
        };
    } | undefined;
    events?: string[] | undefined;
    alarms?: string[] | undefined;
    description?: string | undefined;
    tags?: string[] | undefined;
    assignee?: string | undefined;
    closed_at?: string | undefined;
    findings?: {
        type: string;
        id: string;
        description: string;
        created_at: string;
        severity: "low" | "medium" | "high" | "critical";
    }[] | undefined;
    notes?: {
        id: string;
        content: string;
        created_at: string;
        author: string;
    }[] | undefined;
}, {
    status: "open" | "closed" | "in_progress" | "resolved";
    uuid: string;
    priority: "low" | "medium" | "high" | "critical";
    name: string;
    created_by: string;
    created_at: string;
    updated_at: string;
    _links?: {
        self: {
            href: string;
            templated?: boolean | undefined;
        };
    } | undefined;
    events?: string[] | undefined;
    alarms?: string[] | undefined;
    description?: string | undefined;
    tags?: string[] | undefined;
    assignee?: string | undefined;
    closed_at?: string | undefined;
    alarm_count?: number | undefined;
    event_count?: number | undefined;
    findings?: {
        type: string;
        id: string;
        description: string;
        created_at: string;
        severity: "low" | "medium" | "high" | "critical";
    }[] | undefined;
    notes?: {
        id: string;
        content: string;
        created_at: string;
        author: string;
    }[] | undefined;
}>;
export declare const InvestigationsResponseSchema: z.ZodObject<{
    _embedded: z.ZodObject<{
        investigations: z.ZodArray<z.ZodObject<{
            uuid: z.ZodString;
            name: z.ZodString;
            description: z.ZodOptional<z.ZodString>;
            status: z.ZodEnum<["open", "closed", "in_progress", "resolved"]>;
            priority: z.ZodEnum<["low", "medium", "high", "critical"]>;
            assignee: z.ZodOptional<z.ZodString>;
            created_by: z.ZodString;
            created_at: z.ZodString;
            updated_at: z.ZodString;
            closed_at: z.ZodOptional<z.ZodString>;
            tags: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
            alarm_count: z.ZodDefault<z.ZodNumber>;
            event_count: z.ZodDefault<z.ZodNumber>;
            findings: z.ZodOptional<z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                type: z.ZodString;
                description: z.ZodString;
                severity: z.ZodEnum<["low", "medium", "high", "critical"]>;
                created_at: z.ZodString;
            }, "strip", z.ZodTypeAny, {
                type: string;
                id: string;
                description: string;
                created_at: string;
                severity: "low" | "medium" | "high" | "critical";
            }, {
                type: string;
                id: string;
                description: string;
                created_at: string;
                severity: "low" | "medium" | "high" | "critical";
            }>, "many">>;
            alarms: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
            events: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
            notes: z.ZodOptional<z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                content: z.ZodString;
                author: z.ZodString;
                created_at: z.ZodString;
            }, "strip", z.ZodTypeAny, {
                id: string;
                content: string;
                created_at: string;
                author: string;
            }, {
                id: string;
                content: string;
                created_at: string;
                author: string;
            }>, "many">>;
            _links: z.ZodOptional<z.ZodObject<{
                self: z.ZodObject<{
                    href: z.ZodString;
                    templated: z.ZodOptional<z.ZodBoolean>;
                }, "strip", z.ZodTypeAny, {
                    href: string;
                    templated?: boolean | undefined;
                }, {
                    href: string;
                    templated?: boolean | undefined;
                }>;
            }, "strip", z.ZodTypeAny, {
                self: {
                    href: string;
                    templated?: boolean | undefined;
                };
            }, {
                self: {
                    href: string;
                    templated?: boolean | undefined;
                };
            }>>;
        }, "strip", z.ZodTypeAny, {
            status: "open" | "closed" | "in_progress" | "resolved";
            uuid: string;
            priority: "low" | "medium" | "high" | "critical";
            name: string;
            created_by: string;
            created_at: string;
            updated_at: string;
            alarm_count: number;
            event_count: number;
            _links?: {
                self: {
                    href: string;
                    templated?: boolean | undefined;
                };
            } | undefined;
            events?: string[] | undefined;
            alarms?: string[] | undefined;
            description?: string | undefined;
            tags?: string[] | undefined;
            assignee?: string | undefined;
            closed_at?: string | undefined;
            findings?: {
                type: string;
                id: string;
                description: string;
                created_at: string;
                severity: "low" | "medium" | "high" | "critical";
            }[] | undefined;
            notes?: {
                id: string;
                content: string;
                created_at: string;
                author: string;
            }[] | undefined;
        }, {
            status: "open" | "closed" | "in_progress" | "resolved";
            uuid: string;
            priority: "low" | "medium" | "high" | "critical";
            name: string;
            created_by: string;
            created_at: string;
            updated_at: string;
            _links?: {
                self: {
                    href: string;
                    templated?: boolean | undefined;
                };
            } | undefined;
            events?: string[] | undefined;
            alarms?: string[] | undefined;
            description?: string | undefined;
            tags?: string[] | undefined;
            assignee?: string | undefined;
            closed_at?: string | undefined;
            alarm_count?: number | undefined;
            event_count?: number | undefined;
            findings?: {
                type: string;
                id: string;
                description: string;
                created_at: string;
                severity: "low" | "medium" | "high" | "critical";
            }[] | undefined;
            notes?: {
                id: string;
                content: string;
                created_at: string;
                author: string;
            }[] | undefined;
        }>, "many">;
    }, "strip", z.ZodTypeAny, {
        investigations: {
            status: "open" | "closed" | "in_progress" | "resolved";
            uuid: string;
            priority: "low" | "medium" | "high" | "critical";
            name: string;
            created_by: string;
            created_at: string;
            updated_at: string;
            alarm_count: number;
            event_count: number;
            _links?: {
                self: {
                    href: string;
                    templated?: boolean | undefined;
                };
            } | undefined;
            events?: string[] | undefined;
            alarms?: string[] | undefined;
            description?: string | undefined;
            tags?: string[] | undefined;
            assignee?: string | undefined;
            closed_at?: string | undefined;
            findings?: {
                type: string;
                id: string;
                description: string;
                created_at: string;
                severity: "low" | "medium" | "high" | "critical";
            }[] | undefined;
            notes?: {
                id: string;
                content: string;
                created_at: string;
                author: string;
            }[] | undefined;
        }[];
    }, {
        investigations: {
            status: "open" | "closed" | "in_progress" | "resolved";
            uuid: string;
            priority: "low" | "medium" | "high" | "critical";
            name: string;
            created_by: string;
            created_at: string;
            updated_at: string;
            _links?: {
                self: {
                    href: string;
                    templated?: boolean | undefined;
                };
            } | undefined;
            events?: string[] | undefined;
            alarms?: string[] | undefined;
            description?: string | undefined;
            tags?: string[] | undefined;
            assignee?: string | undefined;
            closed_at?: string | undefined;
            alarm_count?: number | undefined;
            event_count?: number | undefined;
            findings?: {
                type: string;
                id: string;
                description: string;
                created_at: string;
                severity: "low" | "medium" | "high" | "critical";
            }[] | undefined;
            notes?: {
                id: string;
                content: string;
                created_at: string;
                author: string;
            }[] | undefined;
        }[];
    }>;
    _links: z.ZodObject<{
        first: z.ZodOptional<z.ZodObject<{
            href: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            href: string;
        }, {
            href: string;
        }>>;
        self: z.ZodObject<{
            href: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            href: string;
        }, {
            href: string;
        }>;
        next: z.ZodOptional<z.ZodObject<{
            href: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            href: string;
        }, {
            href: string;
        }>>;
        last: z.ZodOptional<z.ZodObject<{
            href: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            href: string;
        }, {
            href: string;
        }>>;
    }, "strip", z.ZodTypeAny, {
        self: {
            href: string;
        };
        first?: {
            href: string;
        } | undefined;
        next?: {
            href: string;
        } | undefined;
        last?: {
            href: string;
        } | undefined;
    }, {
        self: {
            href: string;
        };
        first?: {
            href: string;
        } | undefined;
        next?: {
            href: string;
        } | undefined;
        last?: {
            href: string;
        } | undefined;
    }>;
    page: z.ZodObject<{
        size: z.ZodNumber;
        totalElements: z.ZodNumber;
        totalPages: z.ZodNumber;
        number: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        number: number;
        size: number;
        totalElements: number;
        totalPages: number;
    }, {
        number: number;
        size: number;
        totalElements: number;
        totalPages: number;
    }>;
}, "strip", z.ZodTypeAny, {
    _links: {
        self: {
            href: string;
        };
        first?: {
            href: string;
        } | undefined;
        next?: {
            href: string;
        } | undefined;
        last?: {
            href: string;
        } | undefined;
    };
    page: {
        number: number;
        size: number;
        totalElements: number;
        totalPages: number;
    };
    _embedded: {
        investigations: {
            status: "open" | "closed" | "in_progress" | "resolved";
            uuid: string;
            priority: "low" | "medium" | "high" | "critical";
            name: string;
            created_by: string;
            created_at: string;
            updated_at: string;
            alarm_count: number;
            event_count: number;
            _links?: {
                self: {
                    href: string;
                    templated?: boolean | undefined;
                };
            } | undefined;
            events?: string[] | undefined;
            alarms?: string[] | undefined;
            description?: string | undefined;
            tags?: string[] | undefined;
            assignee?: string | undefined;
            closed_at?: string | undefined;
            findings?: {
                type: string;
                id: string;
                description: string;
                created_at: string;
                severity: "low" | "medium" | "high" | "critical";
            }[] | undefined;
            notes?: {
                id: string;
                content: string;
                created_at: string;
                author: string;
            }[] | undefined;
        }[];
    };
}, {
    _links: {
        self: {
            href: string;
        };
        first?: {
            href: string;
        } | undefined;
        next?: {
            href: string;
        } | undefined;
        last?: {
            href: string;
        } | undefined;
    };
    page: {
        number: number;
        size: number;
        totalElements: number;
        totalPages: number;
    };
    _embedded: {
        investigations: {
            status: "open" | "closed" | "in_progress" | "resolved";
            uuid: string;
            priority: "low" | "medium" | "high" | "critical";
            name: string;
            created_by: string;
            created_at: string;
            updated_at: string;
            _links?: {
                self: {
                    href: string;
                    templated?: boolean | undefined;
                };
            } | undefined;
            events?: string[] | undefined;
            alarms?: string[] | undefined;
            description?: string | undefined;
            tags?: string[] | undefined;
            assignee?: string | undefined;
            closed_at?: string | undefined;
            alarm_count?: number | undefined;
            event_count?: number | undefined;
            findings?: {
                type: string;
                id: string;
                description: string;
                created_at: string;
                severity: "low" | "medium" | "high" | "critical";
            }[] | undefined;
            notes?: {
                id: string;
                content: string;
                created_at: string;
                author: string;
            }[] | undefined;
        }[];
    };
}>;
export declare const CreateInvestigationSchema: z.ZodObject<{
    name: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    priority: z.ZodDefault<z.ZodEnum<["low", "medium", "high", "critical"]>>;
    assignee: z.ZodOptional<z.ZodString>;
    tags: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    alarm_ids: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    event_ids: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
}, "strip", z.ZodTypeAny, {
    priority: "low" | "medium" | "high" | "critical";
    name: string;
    description?: string | undefined;
    tags?: string[] | undefined;
    assignee?: string | undefined;
    alarm_ids?: string[] | undefined;
    event_ids?: string[] | undefined;
}, {
    name: string;
    priority?: "low" | "medium" | "high" | "critical" | undefined;
    description?: string | undefined;
    tags?: string[] | undefined;
    assignee?: string | undefined;
    alarm_ids?: string[] | undefined;
    event_ids?: string[] | undefined;
}>;
export declare const UpdateInvestigationSchema: z.ZodObject<{
    name: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    status: z.ZodOptional<z.ZodEnum<["open", "closed", "in_progress", "resolved"]>>;
    priority: z.ZodOptional<z.ZodEnum<["low", "medium", "high", "critical"]>>;
    assignee: z.ZodOptional<z.ZodString>;
    tags: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
}, "strip", z.ZodTypeAny, {
    status?: "open" | "closed" | "in_progress" | "resolved" | undefined;
    priority?: "low" | "medium" | "high" | "critical" | undefined;
    name?: string | undefined;
    description?: string | undefined;
    tags?: string[] | undefined;
    assignee?: string | undefined;
}, {
    status?: "open" | "closed" | "in_progress" | "resolved" | undefined;
    priority?: "low" | "medium" | "high" | "critical" | undefined;
    name?: string | undefined;
    description?: string | undefined;
    tags?: string[] | undefined;
    assignee?: string | undefined;
}>;
export type Investigation = z.infer<typeof InvestigationSchema>;
export type InvestigationsResponse = z.infer<typeof InvestigationsResponseSchema>;
export type CreateInvestigation = z.infer<typeof CreateInvestigationSchema>;
export type UpdateInvestigation = z.infer<typeof UpdateInvestigationSchema>;
export declare const GetInvestigationsArgsSchema: z.ZodObject<{
    account_name: z.ZodString;
    page: z.ZodDefault<z.ZodNumber>;
    size: z.ZodDefault<z.ZodNumber>;
    sort: z.ZodOptional<z.ZodString>;
    status: z.ZodOptional<z.ZodEnum<["open", "closed", "in_progress", "resolved"]>>;
    priority: z.ZodOptional<z.ZodEnum<["low", "medium", "high", "critical"]>>;
    assignee: z.ZodOptional<z.ZodString>;
    created_after: z.ZodOptional<z.ZodNumber>;
    created_before: z.ZodOptional<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    account_name: string;
    page: number;
    size: number;
    sort?: string | undefined;
    status?: "open" | "closed" | "in_progress" | "resolved" | undefined;
    priority?: "low" | "medium" | "high" | "critical" | undefined;
    assignee?: string | undefined;
    created_after?: number | undefined;
    created_before?: number | undefined;
}, {
    account_name: string;
    sort?: string | undefined;
    status?: "open" | "closed" | "in_progress" | "resolved" | undefined;
    priority?: "low" | "medium" | "high" | "critical" | undefined;
    page?: number | undefined;
    size?: number | undefined;
    assignee?: string | undefined;
    created_after?: number | undefined;
    created_before?: number | undefined;
}>;
export declare const GetInvestigationDetailsArgsSchema: z.ZodObject<{
    investigation_id: z.ZodString;
}, "strip", z.ZodTypeAny, {
    investigation_id: string;
}, {
    investigation_id: string;
}>;
export declare const CreateInvestigationArgsSchema: z.ZodObject<{
    account_name: z.ZodString;
    name: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    priority: z.ZodDefault<z.ZodEnum<["low", "medium", "high", "critical"]>>;
    assignee: z.ZodOptional<z.ZodString>;
    tags: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    alarm_ids: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    event_ids: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
}, "strip", z.ZodTypeAny, {
    priority: "low" | "medium" | "high" | "critical";
    account_name: string;
    name: string;
    description?: string | undefined;
    tags?: string[] | undefined;
    assignee?: string | undefined;
    alarm_ids?: string[] | undefined;
    event_ids?: string[] | undefined;
}, {
    account_name: string;
    name: string;
    priority?: "low" | "medium" | "high" | "critical" | undefined;
    description?: string | undefined;
    tags?: string[] | undefined;
    assignee?: string | undefined;
    alarm_ids?: string[] | undefined;
    event_ids?: string[] | undefined;
}>;
export declare const UpdateInvestigationArgsSchema: z.ZodObject<{
    investigation_id: z.ZodString;
    name: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    status: z.ZodOptional<z.ZodEnum<["open", "closed", "in_progress", "resolved"]>>;
    priority: z.ZodOptional<z.ZodEnum<["low", "medium", "high", "critical"]>>;
    assignee: z.ZodOptional<z.ZodString>;
    tags: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
}, "strip", z.ZodTypeAny, {
    investigation_id: string;
    status?: "open" | "closed" | "in_progress" | "resolved" | undefined;
    priority?: "low" | "medium" | "high" | "critical" | undefined;
    name?: string | undefined;
    description?: string | undefined;
    tags?: string[] | undefined;
    assignee?: string | undefined;
}, {
    investigation_id: string;
    status?: "open" | "closed" | "in_progress" | "resolved" | undefined;
    priority?: "low" | "medium" | "high" | "critical" | undefined;
    name?: string | undefined;
    description?: string | undefined;
    tags?: string[] | undefined;
    assignee?: string | undefined;
}>;
export declare const AddInvestigationNoteArgsSchema: z.ZodObject<{
    investigation_id: z.ZodString;
    content: z.ZodString;
}, "strip", z.ZodTypeAny, {
    content: string;
    investigation_id: string;
}, {
    content: string;
    investigation_id: string;
}>;
export declare const DeleteInvestigationArgsSchema: z.ZodObject<{
    investigation_id: z.ZodString;
}, "strip", z.ZodTypeAny, {
    investigation_id: string;
}, {
    investigation_id: string;
}>;
export type GetInvestigationsArgs = z.infer<typeof GetInvestigationsArgsSchema>;
export type GetInvestigationDetailsArgs = z.infer<typeof GetInvestigationDetailsArgsSchema>;
export type CreateInvestigationArgs = z.infer<typeof CreateInvestigationArgsSchema>;
export type UpdateInvestigationArgs = z.infer<typeof UpdateInvestigationArgsSchema>;
export type AddInvestigationNoteArgs = z.infer<typeof AddInvestigationNoteArgsSchema>;
export type DeleteInvestigationArgs = z.infer<typeof DeleteInvestigationArgsSchema>;
export declare const AdvancedQueryRequestSchema: z.ZodObject<{
    tenant_id: z.ZodString;
    query_string: z.ZodString;
    query_language: z.ZodEnum<["SQL", "PPL"]>;
    time_range_start: z.ZodOptional<z.ZodNumber>;
    time_range_end: z.ZodOptional<z.ZodNumber>;
    page: z.ZodDefault<z.ZodNumber>;
    page_size: z.ZodDefault<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    page: number;
    tenant_id: string;
    query_string: string;
    query_language: "SQL" | "PPL";
    page_size: number;
    time_range_start?: number | undefined;
    time_range_end?: number | undefined;
}, {
    tenant_id: string;
    query_string: string;
    query_language: "SQL" | "PPL";
    page?: number | undefined;
    time_range_start?: number | undefined;
    time_range_end?: number | undefined;
    page_size?: number | undefined;
}>;
export declare const AdvancedQuerySchemaColumnSchema: z.ZodObject<{
    name: z.ZodString;
    type: z.ZodString;
}, "strip", z.ZodTypeAny, {
    type: string;
    name: string;
}, {
    type: string;
    name: string;
}>;
export declare const AdvancedQueryResponseSchema: z.ZodObject<{
    schema: z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        type: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        type: string;
        name: string;
    }, {
        type: string;
        name: string;
    }>, "many">;
    total: z.ZodNumber;
    datarows: z.ZodArray<z.ZodArray<z.ZodAny, "many">, "many">;
    size: z.ZodNumber;
    error: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    status: z.ZodNumber;
    results_id: z.ZodString;
}, "strip", z.ZodTypeAny, {
    status: number;
    size: number;
    total: number;
    schema: {
        type: string;
        name: string;
    }[];
    datarows: any[][];
    results_id: string;
    error?: Record<string, any> | undefined;
}, {
    status: number;
    size: number;
    total: number;
    schema: {
        type: string;
        name: string;
    }[];
    datarows: any[][];
    results_id: string;
    error?: Record<string, any> | undefined;
}>;
export declare const AdvancedQueryPerformanceSchema: z.ZodObject<{
    execution_time_ms: z.ZodNumber;
    rows_examined: z.ZodOptional<z.ZodNumber>;
    rows_returned: z.ZodNumber;
    memory_usage_mb: z.ZodOptional<z.ZodNumber>;
    query_complexity: z.ZodOptional<z.ZodEnum<["low", "medium", "high"]>>;
}, "strip", z.ZodTypeAny, {
    execution_time_ms: number;
    rows_returned: number;
    rows_examined?: number | undefined;
    memory_usage_mb?: number | undefined;
    query_complexity?: "low" | "medium" | "high" | undefined;
}, {
    execution_time_ms: number;
    rows_returned: number;
    rows_examined?: number | undefined;
    memory_usage_mb?: number | undefined;
    query_complexity?: "low" | "medium" | "high" | undefined;
}>;
export type AdvancedQueryRequest = z.infer<typeof AdvancedQueryRequestSchema>;
export type AdvancedQuerySchemaColumn = z.infer<typeof AdvancedQuerySchemaColumnSchema>;
export type AdvancedQueryResponse = z.infer<typeof AdvancedQueryResponseSchema>;
export type AdvancedQueryPerformance = z.infer<typeof AdvancedQueryPerformanceSchema>;
export declare const ExecuteAdvancedQueryArgsSchema: z.ZodObject<{
    account_name: z.ZodString;
    query_string: z.ZodString;
    query_language: z.ZodDefault<z.ZodEnum<["SQL", "PPL"]>>;
    time_range_start: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodNumber]>>;
    time_range_end: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodNumber]>>;
    page: z.ZodDefault<z.ZodNumber>;
    page_size: z.ZodDefault<z.ZodNumber>;
    include_performance: z.ZodDefault<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    account_name: string;
    page: number;
    query_string: string;
    query_language: "SQL" | "PPL";
    page_size: number;
    include_performance: boolean;
    time_range_start?: string | number | undefined;
    time_range_end?: string | number | undefined;
}, {
    account_name: string;
    query_string: string;
    page?: number | undefined;
    query_language?: "SQL" | "PPL" | undefined;
    time_range_start?: string | number | undefined;
    time_range_end?: string | number | undefined;
    page_size?: number | undefined;
    include_performance?: boolean | undefined;
}>;
export declare const ValidateQuerySyntaxArgsSchema: z.ZodObject<{
    query_string: z.ZodString;
    query_language: z.ZodDefault<z.ZodEnum<["SQL", "PPL"]>>;
}, "strip", z.ZodTypeAny, {
    query_string: string;
    query_language: "SQL" | "PPL";
}, {
    query_string: string;
    query_language?: "SQL" | "PPL" | undefined;
}>;
export declare const GetQueryExamplesArgsSchema: z.ZodObject<{
    category: z.ZodOptional<z.ZodEnum<["security", "performance", "compliance", "investigation", "basic"]>>;
    query_language: z.ZodDefault<z.ZodEnum<["SQL", "PPL", "both"]>>;
    difficulty: z.ZodOptional<z.ZodEnum<["beginner", "intermediate", "advanced"]>>;
}, "strip", z.ZodTypeAny, {
    query_language: "SQL" | "PPL" | "both";
    category?: "security" | "performance" | "compliance" | "investigation" | "basic" | undefined;
    difficulty?: "beginner" | "intermediate" | "advanced" | undefined;
}, {
    query_language?: "SQL" | "PPL" | "both" | undefined;
    category?: "security" | "performance" | "compliance" | "investigation" | "basic" | undefined;
    difficulty?: "beginner" | "intermediate" | "advanced" | undefined;
}>;
export type ExecuteAdvancedQueryArgs = z.infer<typeof ExecuteAdvancedQueryArgsSchema>;
export type ValidateQuerySyntaxArgs = z.infer<typeof ValidateQuerySyntaxArgsSchema>;
export type GetQueryExamplesArgs = z.infer<typeof GetQueryExamplesArgsSchema>;
export declare const QueryValidationResponseSchema: z.ZodObject<{
    is_valid: z.ZodBoolean;
    errors: z.ZodArray<z.ZodObject<{
        line: z.ZodOptional<z.ZodNumber>;
        column: z.ZodOptional<z.ZodNumber>;
        message: z.ZodString;
        type: z.ZodEnum<["syntax", "semantic", "security", "performance"]>;
    }, "strip", z.ZodTypeAny, {
        message: string;
        type: "security" | "performance" | "syntax" | "semantic";
        line?: number | undefined;
        column?: number | undefined;
    }, {
        message: string;
        type: "security" | "performance" | "syntax" | "semantic";
        line?: number | undefined;
        column?: number | undefined;
    }>, "many">;
    warnings: z.ZodArray<z.ZodObject<{
        line: z.ZodOptional<z.ZodNumber>;
        column: z.ZodOptional<z.ZodNumber>;
        message: z.ZodString;
        type: z.ZodEnum<["performance", "best_practice", "security"]>;
    }, "strip", z.ZodTypeAny, {
        message: string;
        type: "security" | "performance" | "best_practice";
        line?: number | undefined;
        column?: number | undefined;
    }, {
        message: string;
        type: "security" | "performance" | "best_practice";
        line?: number | undefined;
        column?: number | undefined;
    }>, "many">;
    estimated_complexity: z.ZodOptional<z.ZodEnum<["low", "medium", "high"]>>;
    suggested_optimizations: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
}, "strip", z.ZodTypeAny, {
    is_valid: boolean;
    errors: {
        message: string;
        type: "security" | "performance" | "syntax" | "semantic";
        line?: number | undefined;
        column?: number | undefined;
    }[];
    warnings: {
        message: string;
        type: "security" | "performance" | "best_practice";
        line?: number | undefined;
        column?: number | undefined;
    }[];
    estimated_complexity?: "low" | "medium" | "high" | undefined;
    suggested_optimizations?: string[] | undefined;
}, {
    is_valid: boolean;
    errors: {
        message: string;
        type: "security" | "performance" | "syntax" | "semantic";
        line?: number | undefined;
        column?: number | undefined;
    }[];
    warnings: {
        message: string;
        type: "security" | "performance" | "best_practice";
        line?: number | undefined;
        column?: number | undefined;
    }[];
    estimated_complexity?: "low" | "medium" | "high" | undefined;
    suggested_optimizations?: string[] | undefined;
}>;
export type QueryValidationResponse = z.infer<typeof QueryValidationResponseSchema>;
//# sourceMappingURL=index.d.ts.map