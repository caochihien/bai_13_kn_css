/**
 * SCORM 2004 4th Edition API Bridge
 * Author: Cao Chí Hiển (caochihien@moet.edu.vn)
 */
(function(window) {
    'use strict';

    var API = null;
    var isInitialized = false;

    function findAPI(win) {
        var findAttempts = 0;
        var findAttemptLimit = 500;
        while ((!win.API_1484_11) && (win.parent) && (win.parent != win) && (findAttempts <= findAttemptLimit)) {
            findAttempts++;
            win = win.parent;
        }
        return win.API_1484_11 || null;
    }

    function getAPI() {
        if (!API) {
            API = findAPI(window);
            if (!API && window.opener) {
                API = findAPI(window.opener);
            }
        }
        return API;
    }

    window.ScormProcess = {
        isInitialized: false,
        init: function() {
            var api = getAPI();
            if (api) {
                var res = api.Initialize("");
                this.isInitialized = (res === "true" || res === true);
                if (this.isInitialized) {
                    api.SetValue("cmi.completion_status", "incomplete");
                    api.SetValue("cmi.success_status", "unknown");
                    api.SetValue("cmi.score.min", "0");
                    api.SetValue("cmi.score.max", "100");
                    api.Commit("");
                }
            } else {
                console.log("[SCORM 2004] Standalone Mode active (LMS API_1484_11 not detected).");
                this.isInitialized = true;
            }
            return this.isInitialized;
        },
        setValue: function(element, value) {
            var api = getAPI();
            if (api && this.isInitialized) {
                return api.SetValue(element, value);
            }
            return "true";
        },
        getValue: function(element) {
            var api = getAPI();
            if (api && this.isInitialized) {
                return api.GetValue(element);
            }
            return "";
        },
        commit: function() {
            var api = getAPI();
            if (api && this.isInitialized) {
                return api.Commit("");
            }
            return "true";
        },
        finish: function(scorePercent, isPassed) {
            var api = getAPI();
            if (api && this.isInitialized) {
                api.SetValue("cmi.score.raw", String(scorePercent));
                api.SetValue("cmi.score.scaled", String((scorePercent / 100).toFixed(2)));
                api.SetValue("cmi.completion_status", "completed");
                api.SetValue("cmi.success_status", isPassed ? "passed" : "failed");
                api.Commit("");
                api.Terminate("");
            }
            console.log("[SCORM 2004 Finish] Score: " + scorePercent + "%, Passed: " + isPassed);
        }
    };
})(window);