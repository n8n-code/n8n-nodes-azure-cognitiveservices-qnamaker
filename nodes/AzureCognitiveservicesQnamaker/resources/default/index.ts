import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Endpoint Settings Get Settings",
					"value": "Endpoint Settings Get Settings",
					"action": "Gets endpoint settings for an endpoint.",
					"description": "Gets endpoint settings for an endpoint.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/endpointSettings"
						}
					}
				},
				{
					"name": "Endpoint Keys Get Keys",
					"value": "Endpoint Keys Get Keys",
					"action": "Gets endpoint keys for an endpoint",
					"description": "Gets endpoint keys for an endpoint",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/endpointkeys"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /endpointSettings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Endpoint Settings Get Settings"
					]
				}
			}
		},
		{
			"displayName": "GET /endpointkeys",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Endpoint Keys Get Keys"
					]
				}
			}
		},
];
